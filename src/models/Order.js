const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      default: 'PENDING'
    },
    quantity: { type: Number, required: true, default: 1 },

  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
