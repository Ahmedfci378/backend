const Order = require('../models/Order');

class OrderRepository {
  async findAll() { return Order.find(); }
  async findById(id) { return Order.findById(id); }
  async create(data) { return Order.create(data); }
  async update(id, data) { return Order.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id) { return Order.findByIdAndDelete(id); }
}

module.exports = new OrderRepository();
