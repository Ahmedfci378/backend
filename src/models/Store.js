const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    description: { type: String },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
      products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],

  },

  { timestamps: true }
);

module.exports = mongoose.model('Store', storeSchema);
