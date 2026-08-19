const Admin   = require('../models/Admin');
const Profile = require('../models/Profile');
const Skill   = require('../models/Skill');

/**
 * Seeds the database on first boot:
 *   - Default admin account
 *   - Default profile (Vrushant's details)
 *   - Default skills (logos are resolved client-side via CDN; no icon stored)
 */

const DEFAULT_SKILLS = [
  { name: 'ADOBE PREMIERE PRO',  icon: '', iconType: 'url' },
  { name: 'DAVINCI RESOLVE',     icon: '', iconType: 'url' },
  { name: 'CAPCUT',              icon: '', iconType: 'url' },
  { name: 'ADOBE AFTER EFFECTS', icon: '', iconType: 'url' },
];

const seedAdmin = async () => {
  try {
    // ── Admin ─────────────────────────────────────────────────────────────────
    const existingAdmin = await Admin.findOne();
    if (!existingAdmin) {
      await Admin.create({
        email:    process.env.ADMIN_EMAIL    || 'vrushantsheldiya@gmail.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
      });
      console.log('Default admin account created');
    }

    // ── Profile ───────────────────────────────────────────────────────────────
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create({
        name:              'Vrushant Sheldiya',
        yearsOfExperience: 3,
        journeyText:
          "I'm Vrushant Sheldiya, a passionate video editor with 3 years of professional experience. My journey began with a deep love for storytelling — I discovered early on that the right cut, the perfect music choice, and precise colour grading could transform raw footage into something genuinely moving. Over the years I've worked across weddings, corporate films, YouTube content, reels, and music videos, developing a keen eye for pacing and emotion. Every project I take on is a new story waiting to be told.",
        email:    'vrushantsheldiya@gmail.com',
        phone:    '9904184708',
        linkedin: 'https://www.linkedin.com/in/vrushant-sheldiya-a7b3aa2a6',
        tagline:  'Crafting stories through the lens of creativity.',
      });
      console.log('Default profile created');
    }

    // ── Skills ────────────────────────────────────────────────────────────────
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany(DEFAULT_SKILLS);
      console.log('Default skills seeded:', DEFAULT_SKILLS.map((s) => s.name).join(', '));
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

module.exports = { seedAdmin };
