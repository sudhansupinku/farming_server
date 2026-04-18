const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['vegetables', 'fruits', 'grains', 'herbs', 'dairy', 'meat'], 
    required: true 
  },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  crop: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' },
  price: { type: Number, required: true },
  unit: { type: String, required: true }, // kg, lb, dozen, etc.
  quantity: { type: Number, required: true },
  images: [String],
  isOrganic: { type: Boolean, default: false },
  harvestDate: Date,
  expiryDate: Date,
  location: {
    city: String,
    state: String
  },
  status: { 
    type: String, 
    enum: ['available', 'sold', 'expired'], 
    default: 'available' 
  },
  ratings: [{
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    review: String,
    date: { type: Date, default: Date.now }
  }],
  averageRating: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);