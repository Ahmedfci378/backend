const express = require('express');
const router = express.Router();
const payoutController = require('../controllers/Payout');
const { authMiddleware} = require('../middleware/auth');
const { roleMiddleware } = require('../middleware/role');
router.get('/all',  payoutController.getAll);
router.get('/my', authMiddleware, roleMiddleware('VENDOR'), payoutController.getVendor);
router.put('/:id/paid', payoutController.markPaid);

module.exports = router;


