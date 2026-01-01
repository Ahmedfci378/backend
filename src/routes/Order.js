const express = require('express');
const router = express.Router();
const orderController = require('../controllers/Order');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, orderController.create);
router.get('/my', authMiddleware, orderController.getMyOrders);
router.get('/:id', authMiddleware, orderController.getOne);

module.exports = router;
