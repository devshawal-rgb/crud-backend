const express = require('express');
const authController = require('./auth.controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { registerSchema, loginSchema } = require('./auth.validation');
const { protect } = require('../../shared/middlewares/auth.middleware');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.get('/me', protect, authController.getMe);

module.exports = router;
