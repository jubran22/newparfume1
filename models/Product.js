const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  nameAr: { type: String, trim: true },
  description: { type: String, required: true },
  descriptionAr: { type: String },
  category: { 
    type: String, 
    required: true,
    enum: ['essential-oils', 'custom-blends', 'home-fragrances', 'bulk-orders']
  },
  subCategory: { type: String },
  brand: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  grade: { 
    type: String, 
    enum: ['therapeutic', 'premium', 'rare', 'royal'],
    default: 'therapeutic'
  },
  price: { type: Number, required: true, min: 0 },
  comparePrice: { type: Number, min: 0 },
  costPerUnit: { type: Number, min: 0 },
  bulkPricing: [{
    minQuantity: Number,
    price: Number
  }],
  images: [{ type: String }],
  stock: { type: Number, required: true, default: 0, min: 0 },
  lowStockAlert: { type: Number, default: 10 },
  unit: { type: String, enum: ['ml', 'kg', 'piece'], default: 'ml' },
  weight: { type: Number, default: 0 },
  dimensions: {
    length: Number,
    width: Number,
    height: Number
  },
  tags: [{ type: String }],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: Number,
    comment: String,
    createdAt: { type: Date, default: Date.now }
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    slug: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update timestamp on save
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);