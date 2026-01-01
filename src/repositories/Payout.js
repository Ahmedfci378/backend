const Payout = require('../models/Payout');

class PayoutRepository {
  async findAll() {
    return Payout.find().populate('vendor', 'name email');
  }

  async findByVendor(vendorId) {
    return Payout.find({ });
  }

  async create(data) {
    return Payout.create(data);
  }

  async update(id, data) {
    return Payout.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Payout.findByIdAndDelete(id);
  }
}

module.exports = new PayoutRepository();
