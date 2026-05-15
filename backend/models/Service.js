const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    en: { type: String, required: true },
    uk: { type: String, required: true },
    de: { type: String, required: true },
    es: { type: String, required: true }
  },
  description: {
    en: String, uk: String, de: String, es: String
  },
  cat: { type: String, required: true }, // 'beauty', 'home', 'auto', 'health'
  provider: { type: String, required: true },
  price: { type: Number, required: true },
  loc: { type: String, required: true },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  img: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);