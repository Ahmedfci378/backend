const express = require('express');
const router = express.Router();
const storeController = require('../controllers/Store');
const { authMiddleware } = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
const Store = require('../models/Store');

// فقط الـ protected routes هنا
router.get('/my', authMiddleware, roleMiddleware('VENDOR'), storeController.getMyStore);
router.post('/', authMiddleware, roleMiddleware('VENDOR'), storeController.createStore);

router.get('/all', async (req, res) => {
  try {
    const stores = await Store.find(); // لو فيه owner reference
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Store.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Store not found' });
    res.json({ message: 'Store deleted successfully', _id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete store' });
  }
});


module.exports = router;
