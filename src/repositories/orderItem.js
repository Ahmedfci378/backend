const OrderItem = require('../models/orderItem');

class OrderItemRepository {
  async findAll() {
    return OrderItem.find().populate('product').populate('vendor');
  }

  async findByOrder(orderId) {
    return OrderItem.find({ order: orderId }).populate('product').populate('vendor');
  }

  async create(data) {
    return OrderItem.create(data);
  }

  async update(id, data) {
    return OrderItem.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return OrderItem.findByIdAndDelete(id);
  }

  async deleteByOrder(orderId) {
    return OrderItem.deleteMany({ order: orderId });
  }
}

module.exports = new OrderItemRepository();
