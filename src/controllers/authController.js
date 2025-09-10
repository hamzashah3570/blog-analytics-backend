import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Register user
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    return next(new ApiError(400, 'User already exists'));
  }

  const user = await User.create({ name, email, password });
  const token = signToken(user);

  res.status(201).json(new ApiResponse(201, { token, user }));
});

// Login user
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return next(new ApiError(401, 'Invalid email or password'));
  }

  const token = signToken(user);
  res.json(new ApiResponse(200, { token, user }));
});
