import { env } from '../config/env.js';
export const notFound = (req, _res, next) => { const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`); error.statusCode = 404; next(error); };
export const errorHandler = (err, _req, res, _next) => {
  const status = err.statusCode || (err.name === 'CastError' ? 400 : err.code === 11000 ? 409 : 500);
  const message = err.code === 11000 ? (err.keyPattern?.email ? 'A user with this email already exists' : err.keyPattern?.registrationNumber ? 'A shop with this registration number already exists' : 'A record with that value already exists') : err.message || 'Internal server error';
  const body = { success: false, message };
  if (err.errors) body.errors = err.errors;
  if (env.NODE_ENV !== 'production' && status === 500) body.stack = err.stack;
  res.status(status).json(body);
};
