const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  try {
    const validData = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    
    // Assign validated data back to request
    if (validData.body) req.body = validData.body;
    if (validData.query) req.query = validData.query;
    if (validData.params) req.params = validData.params;

    return next();
  } catch (error) {
    if (error.errors && Array.isArray(error.errors)) {
      const errorMessage = error.errors.map((err) => `${err.path.join('.')}: ${err.message}`).join(', ');
      return next(new ApiError(400, `Validation Error: ${errorMessage}`));
    }
    return next(new ApiError(400, error.message || 'Invalid Request Data'));
  }
};

module.exports = validate;
