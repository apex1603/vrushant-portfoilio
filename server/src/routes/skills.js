const express = require('express');
const Skill = require('../models/Skill');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/skills — public
router.get('/', async (_req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/skills — protected
router.post('/', protect, async (req, res) => {
  try {
    const { name, icon, iconType } = req.body;
    if (!name) return res.status(400).json({ message: 'Skill name is required' });

    const skill = await Skill.create({
      name: name.trim(),
      icon: icon || '',
      iconType: iconType || 'devicon',
    });
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/skills/:id — protected
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, icon, iconType } = req.body;
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { name, icon, iconType },
      { new: true, runValidators: true }
    );
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/skills/:id — protected
router.delete('/:id', protect, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Skill deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
