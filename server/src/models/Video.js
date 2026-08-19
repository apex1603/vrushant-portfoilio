const mongoose = require('mongoose');

const isValidUrl = (v) => { try { new URL(v); return true; } catch { return false; } };

const videoSchema = new mongoose.Schema(
  {
    title: {
      type:     String,
      required: [true, 'Title is required'],
      trim:     true,
    },
    description: {
      type:    String,
      default: '',
      trim:    true,
    },
    // Cloudinary video delivery URL — never proxied by this server
    videoUrl: {
      type:     String,
      required: [true, 'Video URL is required'],
      trim:     true,
      validate: { validator: isValidUrl, message: 'videoUrl must be a valid URL' },
    },
    // Cloudinary thumbnail (image) delivery URL
    thumbnailUrl: {
      type:     String,
      required: [true, 'Thumbnail URL is required'],
      trim:     true,
      validate: { validator: isValidUrl, message: 'thumbnailUrl must be a valid URL' },
    },
    // Reference to Category document
    categoryId: {
      type:    mongoose.Schema.Types.ObjectId,
      ref:     'Category',
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Video', videoSchema);
