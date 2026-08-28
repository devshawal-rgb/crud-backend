const { z } = require('zod');

const createProductSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(2, 'Title must be at least 2 characters'),
    description: z.string({ required_error: 'Description is required' }),
    price: z.number({ required_error: 'Price is required' }).nonnegative('Price must be non-negative'),
    category: z.string({ required_error: 'Category is required' }),
    stock: z.number().int().nonnegative('Stock must be a non-negative integer').optional(),
  }),
});

const updateProductSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
  body: z.object({
    title: z.string().min(2).optional(),
    description: z.string().optional(),
    price: z.number().nonnegative().optional(),
    category: z.string().optional(),
    stock: z.number().int().nonnegative().optional(),
  }),
});

const getProductByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Product ID is required'),
  }),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  getProductByIdSchema,
};
