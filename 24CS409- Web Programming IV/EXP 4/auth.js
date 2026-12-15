import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const token = req.headers.authorization?.startsWith('Bearer ') && req.headers.authorization.slice(7);
  if (!token) throw new ApiError(401, 'Authentication required');
  try {
    const { id } = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(id);
    if (!user || !user.isActive) throw new ApiError(401, 'Authentication required');
    req.user = user;
    next();
  } catch (error) { if (error instanceof ApiError) throw error; throw new ApiError(401, 'Invalid or expired token'); }
});
export const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'You are not authorized to perform this action'));
  next();
};
