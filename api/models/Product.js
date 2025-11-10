const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      lowercase: true,
      index: true
    },
    description: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true,
      index: true
    },
    category: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      index: true
    },
    images: [
      {
        url: String,
        alt: String
      }
    ],
    features: [String],
    specs: mongoose.Schema.Types.Mixed,
    stock: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      default: 0
    },
    reviewsCount: {
      type: Number,
      default: 0
    },
    featured: {
      type: Boolean,
      default: false
    },
    promo: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

ProductSchema.index({ name: 'text', description: 'text', brand: 'text' });

ProductSchema.pre('save', function generateSlug(next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
  next();
});

module.exports =
  mongoose.models.Product || mongoose.model('Product', ProductSchema);
