const express = require('express');
const Profile = require('../models/Profile');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/profile — public
router.get('/', async (_req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/profile — protected
router.put('/', protect, async (req, res) => {
  try {
    const { name, yearsOfExperience, journeyText, email, phone, linkedin, tagline } = req.body;

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }

    if (name !== undefined) profile.name = name;
    if (yearsOfExperience !== undefined) profile.yearsOfExperience = yearsOfExperience;
    if (journeyText !== undefined) profile.journeyText = journeyText;
    if (email !== undefined) profile.email = email;
    if (phone !== undefined) profile.phone = phone;
    if (linkedin !== undefined) profile.linkedin = linkedin;
    if (tagline !== undefined) profile.tagline = tagline;

    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
