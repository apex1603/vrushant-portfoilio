const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Vrushant Sheldiya',
      trim: true,
    },
    yearsOfExperience: {
      type: Number,
      default: 3,
    },
    journeyText: {
      type: String,
      default: '',
    },
    email: {
      type: String,
      default: 'vrushantsheldiya@gmail.com',
      trim: true,
    },
    phone: {
      type: String,
      default: '9904184708',
      trim: true,
    },
    linkedin: {
      type: String,
      default: 'https://www.linkedin.com/in/vrushant-sheldiya-a7b3aa2a6',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Crafting stories through the lens of creativity.',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
