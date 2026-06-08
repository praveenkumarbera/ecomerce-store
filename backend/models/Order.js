const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String, image: String, price: Number,
    quantity: { type: Number, required: true },
  }],
  shippingAddress: {
    street: String, city: String, state: String, zip: String, country: String,
  },
  paymentMethod: { type: String, default: 'Card' },
  subtotal: Number,
  shippingPrice: Number,
  taxPrice: Number,
  totalPrice: Number,
  isPaid: { type: Boolean, default: false },
  isDelivered: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['Pending','Processing','Shipped','Delivered','Cancelled'],
    default: 'Pending',
  },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
