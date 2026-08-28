const express = require('express');
const productController = require('./product.controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const {
  createProductSchema,
  updateProductSchema,
  getProductByIdSchema,
} = require('./product.validation');

const router = express.Router();

router
  .route('/')
  .post(protect, validate(createProductSchema), productController.create)
  .get(productController.getAll);

router
  .route('/:id')
  .get(validate(getProductByIdSchema), productController.getById)
  .put(protect, validate(updateProductSchema), productController.update)
  .delete(protect, validate(getProductByIdSchema), productController.delete);

module.exports = router;
