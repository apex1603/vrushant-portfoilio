const express   = require('express');
const mongoose  = require('mongoose');
const Video     = require('../models/Video');
const { protect } = require('../middleware/auth');

const router = express.Router();

const isValidUrl = (v) => { try { new URL(v); return true; } catch { return false; } };

// ── GET /api/videos ───────────────────────────────────────────────────────────
// Public. Optional ?category=<ObjectId> to filter by category.
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && mongoose.Types.ObjectId.isValid(req.query.category)) {
      filter.categoryId = req.query.category;
    }
    const videos = await Video.find(filter)
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/videos/:id ───────────────────────────────────────────────────────
// Public — single video with populated category.
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid video id' });
    }
    const video = await Video.findById(req.params.id).populate('categoryId', 'name');
    if (!video) return res.status(404).json({ message: 'Video not found' });
    res.json(video);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/videos ──────────────────────────────────────────────────────────
// Protected — add a video by pasting Cloudinary URLs. No file upload.
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, videoUrl, thumbnailUrl, categoryId } = req.body;

    // ── Validation ─────────────────────────────────────────────────────────
    if (!title?.trim())
      return res.status(400).json({ message: 'Title is required' });

    if (!videoUrl?.trim())
      return res.status(400).json({ message: 'Video URL is required' });
    if (!isValidUrl(videoUrl.trim()))
      return res.status(400).json({ message: 'videoUrl must be a valid URL' });

    if (!thumbnailUrl?.trim())
      return res.status(400).json({ message: 'Thumbnail URL is required' });
    if (!isValidUrl(thumbnailUrl.trim()))
      return res.status(400).json({ message: 'thumbnailUrl must be a valid URL' });

    const catId =
      categoryId && mongoose.Types.ObjectId.isValid(categoryId) ? categoryId : null;

    const video = await Video.create({
      title:        title.trim(),
      description:  description ? description.trim() : '',
      videoUrl:     videoUrl.trim(),
      thumbnailUrl: thumbnailUrl.trim(),
      categoryId:   catId,
    });

    const populated = await video.populate('categoryId', 'name');
    res.status(201).json(populated);
  } catch (err) {
    console.error('Add video error:', err);
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/videos/:id ───────────────────────────────────────────────────────
// Protected — update any video field.
router.put('/:id', protect, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid video id' });
    }

    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const { title, description, videoUrl, thumbnailUrl, categoryId } = req.body;

    if (title        !== undefined) video.title       = title.trim();
    if (description  !== undefined) video.description = description.trim();

    if (videoUrl !== undefined) {
      if (!isValidUrl(videoUrl.trim()))
        return res.status(400).json({ message: 'videoUrl must be a valid URL' });
      video.videoUrl = videoUrl.trim();
    }

    if (thumbnailUrl !== undefined) {
      if (!isValidUrl(thumbnailUrl.trim()))
        return res.status(400).json({ message: 'thumbnailUrl must be a valid URL' });
      video.thumbnailUrl = thumbnailUrl.trim();
    }

    if (categoryId !== undefined) {
      video.categoryId =
        categoryId && mongoose.Types.ObjectId.isValid(categoryId) ? categoryId : null;
    }

    await video.save();
    const populated = await video.populate('categoryId', 'name');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/videos/:id ────────────────────────────────────────────────────
// Protected — removes MongoDB document only. Cloudinary files are unaffected.
router.delete('/:id', protect, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid video id' });
    }
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    await video.deleteOne();
    res.json({ message: 'Video deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
