const express = require('express');
const router = express.Router();
const productController = require('../controllers/Product');
const { authMiddleware} = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');

router.get('/', productController.getAll);
router.get('/:id', productController.getOne);
router.post('/', authMiddleware, roleMiddleware('VENDOR'), productController.create);
router.put('/:id', authMiddleware, roleMiddleware('VENDOR'), productController.update);
router.delete('/:id', authMiddleware, roleMiddleware('VENDOR'), productController.delete);

module.exports = router;
