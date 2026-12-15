import * as authService from '../services/authService.js';
import asyncHandler from '../utils/asyncHandler.js';
export const login = asyncHandler(async (req, res) => res.json({ success: true, data: await authService.login(req.body) }));
export const me = asyncHandler(async (req, res) => res.json({ success: true, data: { user: req.user } }));
export const register = asyncHandler(async (req, res) => res.status(201).json({ success: true, data: { user: await authService.register(req.body) } }));
export const logout = asyncHandler(async (_req, res) => { /* Add refresh-token revocation or JWT blacklist here when tokens become stateful. */ res.json({ success: true, message: 'Logged out successfully' }); });
export const changePassword = asyncHandler(async (req, res) => res.json({ success: true, data: await authService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword) }));
