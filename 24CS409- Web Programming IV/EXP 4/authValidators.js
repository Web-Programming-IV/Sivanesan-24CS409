import { body } from 'express-validator';
import { ROLE_VALUES } from '../utils/constants.js';
export const loginValidation = [body('email').isEmail().normalizeEmail(), body('password').isString().notEmpty()];
export const registerValidation = [body('name').trim().notEmpty(), body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 8 }), body('role').isIn(ROLE_VALUES), body('phone').optional().trim()];
export const passwordValidation = [body('currentPassword').isString().notEmpty(), body('newPassword').isLength({ min: 8 })];
