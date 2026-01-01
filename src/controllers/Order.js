const orderService = require('../services/Order');

exports.create = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.user.id, req.body.items);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrdersByCustomer(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    res.json(order);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};
