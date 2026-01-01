const payoutService = require('../services/Payout');

exports.getAll = async (req, res) => {
  try {
    const payouts = await payoutService.getAllPayouts();
    res.json(payouts);
    // console.log(payouts);
    
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getVendor = async (req, res) => {
  try {
    const payouts = await payoutService.getVendorPayouts({ vendor: req.user.id });
     res.json(payouts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.markPaid = async (req, res) => {
  try {
    const payout = await payoutService.markAsPaid(req.params.id);
    res.json(payout);
  } catch (err) {
    res.status(404).json({ error: err.message })
  }
}