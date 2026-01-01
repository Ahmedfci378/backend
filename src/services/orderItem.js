const orderItemRepo = require('../repositories/orderItem');

class OrderItemService {
  async getItemsByOrder(orderId) {
    return orderItemRepo.findByOrder(orderId);
  }

  async createItem(data) {
    return orderItemRepo.create(data);
  }

  async updateItem(id, data) {
    const updated = await orderItemRepo.update(id, data);
    if (!updated) throw new Error('OrderItem not found');
    return updated;
  }

  async deleteItem(id) {
    const deleted = await orderItemRepo.delete(id);
    if (!deleted) throw new Error('OrderItem not found');
    return deleted;
  }
}

module.exports = new OrderItemService();
