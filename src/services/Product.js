const productRepo = require('../repositories/Product');
const storeRepo = require('../repositories/Store');

class ProductService {
  async getAllProducts() {
    return productRepo.findAll();
  }

  async getProductById(id) {
    const product = await productRepo.findById(id);
    if (!product) throw new Error('Product not found');
    return product;
  }

   async createProduct(data, vendorId) {
    // أجيب store بتاع الـ vendor
    const store = await storeRepo.findByVendor( vendorId );
    if (!store) throw new Error('Store not found');

    // أنشئ المنتج وربطه بالـ store
    const product = await productRepo.create({ ...data, store: store._id });
    store.products.push(product._id);
    await store.save();

    return product;
  }

  async updateProduct(id, data) {
    const updated = await productRepo.update(id, data);
    if (!updated) throw new Error('Product not found');
    return updated;
  }

  async deleteProduct(id) {
    const deleted = await productRepo.delete(id);
    if (!deleted) throw new Error('Product not found');
    return deleted;
  }
}

module.exports = new ProductService();
