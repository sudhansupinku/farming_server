const express = require('express');
const Crop = require('../models/Crop');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get farmer's crops
router.get('/', auth, authorize('farmer'), async (req, res) => {
  try {
    const crops = await Crop.find({ farmer: req.user._id }).populate('farm', 'name');
    res.json(crops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create crop
router.post('/', auth, authorize('farmer'), async (req, res) => {
  try {
    const crop = new Crop({
      ...req.body,
      farmer: req.user._id
    });
    await crop.save();
    res.status(201).json(crop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update crop
router.put('/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    
    if (!crop) {
      return res.status(404).json({ message: 'Crop not found' });
    }

    if (crop.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedCrop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedCrop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;