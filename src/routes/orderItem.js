const express = require('express');
const router = express.Router();
const orderItemController = require('../controllers/orderItem');
const { authMiddleware} = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');

router.get('/order/:orderId', authMiddleware, orderItemController.getByOrder);
router.post('/', authMiddleware, roleMiddleware('VENDOR'), orderItemController.create);
router.put('/:id', authMiddleware, roleMiddleware('VENDOR'), orderItemController.update);
router.delete('/:id', authMiddleware, roleMiddleware('VENDOR'), orderItemController.delete);

module.exports = router;
