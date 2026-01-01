const orderItemService = require('../services/orderItem');

exports.getByOrder = async (req, res) => {
  try {
    const items = await orderItemService.getItemsByOrder(req.params.orderId);
    res.json(items);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await orderItemService.createItem(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await orderItemService.updateItem(req.params.id, req.body);
    res.json(item);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    await orderItemService.deleteItem(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};
