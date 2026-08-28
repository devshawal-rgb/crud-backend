const authService = require('./auth.service');
const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');

class AuthController {
  register = catchAsync(async (req, res) => {
    const result = await authService.register(req.body);
    res.status(201).json(new ApiResponse(201, result, 'User registered successfully'));
  });

  login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.status(200).json(new ApiResponse(200, result, 'User logged in successfully'));
  });

  getMe = catchAsync(async (req, res) => {
    const user = await authService.getProfile(req.user.id);
    res.status(200).json(new ApiResponse(200, user, 'Profile fetched successfully'));
  });
}

module.exports = new AuthController();
