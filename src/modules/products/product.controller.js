const productService = require('./product.service');
const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');

class ProductController {
  create = catchAsync(async (req, res) => {
    const product = await productService.createProduct(req.body, req.user._id);
    res.status(201).json(new ApiResponse(201, product, 'Product created successfully'));
  });

  getAll = catchAsync(async (req, res) => {
    const result = await productService.getAllProducts(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Products retrieved successfully'));
  });

  getById = catchAsync(async (req, res) => {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json(new ApiResponse(200, product, 'Product retrieved successfully'));
  });

  update = catchAsync(async (req, res) => {
    const product = await productService.updateProduct(req.params.id, req.body, req.user._id);
    res.status(200).json(new ApiResponse(200, product, 'Product updated successfully'));
  });

  delete = catchAsync(async (req, res) => {
    await productService.deleteProduct(req.params.id, req.user._id);
    res.status(200).json(new ApiResponse(200, null, 'Product deleted successfully'));
  });
}

module.exports = new ProductController();
