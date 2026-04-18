const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  variety: String,
  farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm', required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plantingDate: { type: Date, required: true },
  expectedHarvestDate: Date,
  actualHarvestDate: Date,
  status: { 
    type: String, 
    enum: ['planted', 'growing', 'harvested', 'sold'], 
    default: 'planted' 
  },
  area: Number, // in acres
  expectedYield: Number,
  actualYield: Number,
  notes: String,
  images: [String],
  expenses: [{
    type: String,
    amount: Number,
    date: Date,
    description: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Crop', cropSchema);