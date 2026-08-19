const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    // Store icon as base64 string or a URL/icon-name reference
    icon: {
      type: String,
      default: '',
    },
    // Optional: icon type — 'base64' | 'url' | 'devicon'
    iconType: {
      type: String,
      enum: ['base64', 'url', 'devicon', 'emoji'],
      default: 'devicon',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
