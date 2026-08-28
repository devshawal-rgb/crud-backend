const Product = require('./product.model');
const ApiError = require('../../shared/utils/ApiError');

class ProductService {
  async createProduct(productData, userId) {
    const product = await Product.create({
      ...productData,
      user: userId,
    });
    return product;
  }

  async getAllProducts(query = {}) {
    const { search, category, page = 1, limit = 10 } = query;
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (category) {
      filter.category = category;
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('user', 'name email')
        .skip(skip)
        .limit(Number(limit))
        .sort({ createdAt: -1 }),
      Product.countDocuments(filter),
    ]);

    return {
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getProductById(id) {
    const product = await Product.findById(id).populate('user', 'name email');
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }
    return product;
  }

  async updateProduct(id, updateData, userId) {
    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    // Check ownership or admin rights
    if (product.user.toString() !== userId.toString()) {
      throw new ApiError(403, 'You are not authorized to update this product');
    }

    Object.assign(product, updateData);
    await product.save();
    return product;
  }

  async deleteProduct(id, userId) {
    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    // Check ownership or admin rights
    if (product.user.toString() !== userId.toString()) {
      throw new ApiError(403, 'You are not authorized to delete this product');
    }

    await product.deleteOne();
    return true;
  }
}

module.exports = new ProductService();
