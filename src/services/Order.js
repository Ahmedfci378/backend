const orderRepo = require('../repositories/Order');
const orderItemRepo = require('../repositories/orderItem');
const Payout = require('../models/Payout');

class OrderService {
  async createOrder(customerId, items) {
    let total = 0;
    for (const item of items) total += item.price * (item.quantity || 1);

    // إنشاء Order
    const order = await orderRepo.create({
      customer: customerId,
      total
    });

    // إنشاء OrderItems و Payout لكل vendor
    for (const item of items) {
      const priceTotal = item.price * (item.quantity || 1);

      await orderItemRepo.create({
        order: order._id,
        product: item.productId,
        vendor: item.vendorId,
        price: priceTotal,
        quantity: item.quantity || 1
      });

      const commissionPercent = parseFloat(process.env.COMMISSION_PERCENT || 0.1);
      const adminCut = priceTotal * commissionPercent;
      const vendorCut = priceTotal - adminCut;

      // حفظ أرباح الـ vendor
      await Payout.create({
        vendor: item.vendorId,
        amount: vendorCut,
        status: 'PENDING'
      });

      // حفظ أرباح الـ admin
      await Payout.create({
        vendor: null, // null = admin
        amount: adminCut,
        status: 'PENDING'
      });
    }

    return order;
  }

  async getOrdersByCustomer(customerId) {
    return orderRepo.findAll().then(orders =>
      orders.filter(o => o.customer.toString() === customerId)
    );
  }

  async getOrderById(id) {
    const order = await orderRepo.findById(id);
    if (!order) throw new Error('Order not found');
    return order;
  }
}

module.exports = new OrderService();
