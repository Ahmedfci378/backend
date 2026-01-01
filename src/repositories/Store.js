const Store = require('../models/Store');

class StoreRepository {
  async findAll() { return Store.find(); }
  async findById(id) { return Store.findById(id); }
async findByVendor(vendorId) {
  return Store.findOne({ vendor: vendorId }).populate('products');
}
  async create(data) { return Store.create(data); }
  async update(id, data) { return Store.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id) { return Store.findByIdAndDelete(id); }
}

module.exports = new StoreRepository();
