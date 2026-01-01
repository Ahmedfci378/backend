const storeService = require('../services/Store');

exports.getMyStore = async (req, res) => {
  try {
    const store = await storeService.getStoreByVendor(req.user.id);
    res.json(store);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.createStore = async (req, res) => {
  try {
    const store = await storeService.createStore(req.body, req.user.id);
    res.status(201).json(store);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
