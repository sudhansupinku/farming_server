const express = require('express');
const Farm = require('../models/Farm');
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Get farmer's farms
router.get('/', auth, authorize('farmer'), async (req, res) => {
  try {
    const farms = await Farm.find({ owner: req.user._id });
    res.json(farms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create farm
router.post('/', auth, authorize('farmer'), upload.array('images', 5), async (req, res) => {
  try {
    const farmData = {
      ...req.body,
      owner: req.user._id,
      images: req.files ? req.files.map(file => file.filename) : []
    };

    const farm = new Farm(farmData);
    await farm.save();
    res.status(201).json(farm);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update farm
router.put('/:id', auth, authorize('farmer'), upload.array('images', 5), async (req, res) => {
  try {
    const farm = await Farm.findById(req.params.id);
    
    if (!farm) {
      return res.status(404).json({ message: 'Farm not found' });
    }

    if (farm.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updateData = { ...req.body };
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => file.filename);
    }

    const updatedFarm = await Farm.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedFarm);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;