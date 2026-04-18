const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    address: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  size: { type: Number, required: true }, // in acres
  soilType: String,
  description: String,
  images: [String],
  fields: [{
    name: String,
    size: Number,
    currentCrop: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Farm', farmSchema);