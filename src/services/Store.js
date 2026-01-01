const storeRepo = require('../repositories/Store');

class StoreService {
  async getStoreByVendor(vendorId) {
    const store = await storeRepo.findByVendor(vendorId);
    if (!store) throw new Error('Store not found');
    return store;
  }

  async createStore(data, vendorId) {
    return storeRepo.create({ ...data, vendor: vendorId });
  }
}

module.exports = new StoreService();
