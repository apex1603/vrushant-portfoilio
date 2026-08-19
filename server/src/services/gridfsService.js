/**
 * GridFS Storage Service
 * ──────────────────────
 * Thin wrapper around GridFSBucket so the rest of the app never imports
 * mongoose / GridFSBucket directly. Swap this file to move to S3 or
 * another provider without touching routes or models.
 */

const mongoose = require('mongoose');
const { getGridFSBucket } = require('../config/db');

/**
 * Stream an uploaded file buffer into GridFS.
 * @param {Buffer}  buffer      - Raw file data
 * @param {string}  filename    - Original or sanitised filename
 * @param {string}  mimeType    - e.g. 'video/mp4'
 * @returns {Promise<ObjectId>} GridFS file _id
 */
const uploadToGridFS = (buffer, filename, mimeType) => {
  return new Promise((resolve, reject) => {
    const bucket = getGridFSBucket();
    const uploadStream = bucket.openUploadStream(filename, {
      contentType: mimeType,
    });

    uploadStream.on('finish', () => resolve(uploadStream.id));
    uploadStream.on('error', reject);

    uploadStream.end(buffer);
  });
};

/**
 * Pipe a GridFS file into an HTTP response with full Range-request support
 * so browsers can seek / scrub the video.
 *
 * @param {ObjectId|string} fileId  - GridFS file _id
 * @param {object}          req     - Express request (reads Range header)
 * @param {object}          res     - Express response
 */
const streamFromGridFS = async (fileId, req, res) => {
  const bucket = getGridFSBucket();
  const _id = new mongoose.Types.ObjectId(fileId);

  // Fetch file metadata
  const files = await bucket.find({ _id }).toArray();
  if (!files || files.length === 0) {
    return res.status(404).json({ message: 'Video file not found' });
  }

  const file = files[0];
  const fileSize = file.length;
  const contentType = file.contentType || 'video/mp4';

  const rangeHeader = req.headers.range;

  if (rangeHeader) {
    // ── Partial content (range request) ──────────────────────────────────────
    const parts = rangeHeader.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
    });

    const downloadStream = bucket.openDownloadStream(_id, {
      start,
      end: end + 1, // GridFS end is exclusive
    });

    downloadStream.on('error', () => res.end());
    downloadStream.pipe(res);
  } else {
    // ── Full file ─────────────────────────────────────────────────────────────
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
    });

    const downloadStream = bucket.openDownloadStream(_id);
    downloadStream.on('error', () => res.end());
    downloadStream.pipe(res);
  }
};

/**
 * Delete a file from GridFS by its _id.
 * @param {ObjectId|string} fileId
 */
const deleteFromGridFS = async (fileId) => {
  const bucket = getGridFSBucket();
  const _id = new mongoose.Types.ObjectId(fileId);
  await bucket.delete(_id);
};

module.exports = { uploadToGridFS, streamFromGridFS, deleteFromGridFS };
