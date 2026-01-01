const payoutRepo = require('../repositories/Payout');

class PayoutService {
  async getAllPayouts() {
    return payoutRepo.findAll();
  }

  async getVendorPayouts(vendorId) {
    return payoutRepo.findByVendor(vendorId);
  }

  async markAsPaid(payoutId) {
    const payout = await payoutRepo.update(payoutId, { status: 'PAID' });
    if (!payout) throw new Error('Payout not found');
    return payout;
  }
}

module.exports = new PayoutService();
