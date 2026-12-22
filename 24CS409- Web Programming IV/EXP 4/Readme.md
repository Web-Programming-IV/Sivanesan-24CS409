Exno:4 
USER AUTHENTICATION WITH JWT 
 
Aim 
To implement secure user registration and login functionality in Pharma Stock Connect using 
JSON Web Tokens (JWT), bcryptjs password hashing and MongoDB. 
 
Algorithm 
1. Establish a connection with MongoDB Atlas. 
2. Create a User model to store name, email, password, phone, role, shop references and 
account status. 
3. Create a registration API (POST /auth/register) using Express.js, restricted to the 
Super Admin. 
4. Accept account details for any of the five roles (super admin, owner, employee, agent, 
distributor) and validate the input. 
5. Check whether the email is already registered. 
6. Hash the password using bcryptjs. 
7. Store the user information in MongoDB. 
8. Accept login credentials through a POST request (POST /auth/login), protected by a 
rate limiter. 
9. Compare the entered password with the stored hashed password and reject inactive 
accounts. 
10. Generate a JWT token containing the user ID and role after successful authentication. 
11. Verify the JWT token using the protect authentication middleware. 
12. Allow authenticated users to access protected routes, and restrict them by role using 
the authorize middleware. 
 
Software Required 
• MongoDB 
• Node.js 
• Express.js 
• React 
 
Program 
1. Authentication Service – services/authService.js 
import jwt from "jsonwebtoken"; 
import User from "../models/User.js"; 
import { env } from "../config/env.js"; 
import ApiError from "../utils/ApiError.js"; 
const issueToken = (user) => 
jwt.sign({ id: user._id, role: user.role }, env.JWT_SECRET, { 
expiresIn: env.JWT_EXPIRES_IN, 
}); 
// User Login 
export const login = async ({ email, password }) => { 
const user = await User.findOne({ email }).select("+password"); 
if (!user || !(await user.comparePassword(password))) 
throw new ApiError(401, "Invalid email or password"); 
if (!user.isActive) throw new ApiError(403, "This account is inactive"); 
return { token: issueToken(user), user: user.toJSON() }; 
}; 
// User Registration 
export const register = async (payload) => { 
if (await User.exists({ email: payload.email })) 
throw new ApiError(409, "A user with this email already exists"); 
const user = await User.create(payload); 
return user.toJSON(); 
}; 
// Change Password 
export const changePassword = async (userId, currentPassword, newPassword) => { 
const user = await User.findById(userId).select("+password"); 
if (!(await user.comparePassword(currentPassword))) 
throw new ApiError(400, "Current password is incorrect"); 
user.password = newPassword; 
await user.save(); 
return { token: issueToken(user) }; 
}; 
2. Authentication Controller – controllers/authController.js 
import * as authService from "../services/authService.js"; 
import asyncHandler from "../utils/asyncHandler.js"; 
export const login = asyncHandler(async (req, res) => 
res.json({ success: true, data: await authService.login(req.body) }) 
); 
export const me = asyncHandler(async (req, res) => 
res.json({ success: true, data: { user: req.user } }) 
); 
export const register = asyncHandler(async (req, res) => 
res.status(201).json({ 
success: true, 
data: { user: await authService.register(req.body) }, 
}) 
); 
export const logout = asyncHandler(async (_req, res) => { 
// Add refresh-token revocation or JWT blacklist here when tokens become stateful. 
res.json({ success: true, message: "Logged out successfully" }); 
}); 
export const changePassword = asyncHandler(async (req, res) => 
res.json({ 
success: true, 
data: await authService.changePassword( 
req.user.id, 
req.body.currentPassword, 
req.body.newPassword 
), 
}) 
); 
3. Authentication Middleware – middleware/auth.js 
import jwt from "jsonwebtoken"; 
import User from "../models/User.js"; 
import { env } from "../config/env.js"; 
import ApiError from "../utils/ApiError.js"; 
import asyncHandler from "../utils/asyncHandler.js"; 
export const protect = asyncHandler(async (req, _res, next) => { 
const token = 
req.headers.authorization?.startsWith("Bearer ") && 
req.headers.authorization.slice(7); 
if (!token) throw new ApiError(401, "Authentication required"); 
try { 
const { id } = jwt.verify(token, env.JWT_SECRET); 
const user = await User.findById(id); 
if (!user || !user.isActive) 
throw new ApiError(401, "Authentication required"); 
req.user = user; 
next(); 
} catch (error) { 
if (error instanceof ApiError) throw error; 
throw new ApiError(401, "Invalid or expired token"); 
} 
}); 
export const authorize = (...roles) => (req, _res, next) => { 
if (!roles.includes(req.user.role)) 
return next(new ApiError(403, "You are not authorized to perform this action")); 
next(); 
}; 
4. Authentication Routes – routes/authRoutes.js 
import { Router } from "express"; 
import * as controller from "../controllers/authController.js"; 
import { protect, authorize } from "../middleware/auth.js"; 
import validate from "../middleware/validate.js"; 
import { authLimiter } from "../middleware/rateLimiters.js"; 
import { loginValidation, registerValidation, passwordValidation } from 
"../validators/authValidators.js"; 
import { ROLES } from "../utils/constants.js"; 
const router = Router(); 
router.post("/login", authLimiter, loginValidation, validate, controller.login); 
router.get("/me", protect, controller.me); 
router.post("/logout", protect, controller.logout); 
router.patch("/change-password", protect, passwordValidation, validate, 
controller.changePassword); 
router.post("/register", protect, authorize(ROLES.SUPER_ADMIN), registerValidation, 
validate, controller.register); 
export default router; 
5. Environment Configuration – .env 
PORT=5000 
NODE_ENV=development 
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING 
JWT_SECRET=YOUR_STRONG_PRIVATE_SECRET 
JWT_EXPIRES_IN=7d 
CLIENT_URL=http://localhost:5173 
Use your existing MongoDB Atlas connection string and a private JWT secret. Do not 
commit this file to Git. 

Result 
Thus, secure user registration and login functionality was implemented successfully in Pharma 
Stock Connect using JWT authentication and bcryptjs password hashing. Protected API access 
was controlled through JWT verification and role-based authorization.
6. Integrate Authentication Routes in app.js 
import authRoutes from "./routes/authRoutes.js"; 
app.use("/api/v1/auth", authRoutes);
