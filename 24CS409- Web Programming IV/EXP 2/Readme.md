Exno:2 
BUILDING REST APIS WITH EXPRESS.JS AND 
MONGODB 
 
Aim 
To design and develop RESTful APIs using Express.js and MongoDB (Mongoose) for the 
Pharma Stock Connect user and authentication module, with input validation, password 
hashing, JWT authentication and role-based access control. 
 
Algorithm 
1. Define the User schema with Mongoose, including name, email, hashed password, 
phone, role, shop references and active status. 
2. Hash the password with bcryptjs in a pre-save hook and add a comparePassword 
method to the model. 
3. Hide the password field from every JSON response. 
4. Create an Express router for the authentication resource under /api/v1/auth. 
5. Define the REST endpoints: POST /login, GET /me, POST /logout, PATCH /change
password and POST /register. 
6. Add middleware to each route: rate limiting, express-validator input validation, JWT 
verification (protect) and role checks (authorize). 
7. Mount the router in app.js with a central 404 handler and error handler. 
8. Return every response in a consistent format: { success, data, message }. 
9. Test each endpoint with PowerShell (Invoke-RestMethod) and the React frontend. 
10. Verify the HTTP status codes in the server log and the stored documents in MongoDB 
Atlas. 
 
Software Required 
• MongoDB 
• Node.js 
• Express.js 
• React 
 
Program 
1. User Model – models/User.js 
import mongoose from "mongoose"; 
import bcrypt from "bcryptjs"; 
import { ROLES } from "../utils/constants.js"; 
const userSchema = new mongoose.Schema( 
{ 
name: { type: String, required: true, trim: true }, 
email: { type: String, required: true, unique: true, lowercase: true, trim: true }, 
password: { type: String, required: true, select: false }, 
phone: { type: String, trim: true }, 
role: { type: String, enum: Object.values(ROLES), required: true }, 
shopIds: { type: [mongoose.Schema.Types.ObjectId], default: [] }, 
distributorId: { type: mongoose.Schema.Types.ObjectId }, 
isActive: { type: Boolean, default: true }, 
}, 
{ timestamps: true } 
); 
// Hash the password only when it is new or changed 
userSchema.pre("save", async function () { 
if (!this.isModified("password")) return; 
this.password = await bcrypt.hash(this.password, 12); 
}); 
userSchema.methods.comparePassword = function (candidate) { 
return bcrypt.compare(candidate, this.password); 
}; 
// Never return the password in JSON responses 
userSchema.set("toJSON", { 
transform: (_doc, ret) => { 
delete ret.password; 
delete ret.__v; 
return ret; 
}, 
}); 
export default mongoose.model("User", userSchema); 
2. REST Routes – routes/authRoutes.js 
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
3. Mounting the API – app.js 
// app.js 
app.use("/api/v1/auth", authRoutes); 
app.use(notFound); 
app.use(errorHandler); 
4. Testing the API – PowerShell 
# Login (returns a JWT token) 


Result 
Thus, the REST APIs for the Pharma Stock Connect authentication module were successfully 
built using Express.js and MongoDB. The endpoints validated input, stored hashed passwords, 
issued JWT tokens and restricted access by role, and the server returned the expected HTTP 
status codes (200, 304, 401 and 409).
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/v1/auth/login ` -ContentType "application/json" ` -Body '{"email":"<admin_email>","password":"<admin_password>"}' 
# Get the current user (protected route) 
Invoke-RestMethod -Method Get -Uri http://localhost:5000/api/v1/auth/me ` -Headers @{ Authorization = "Bearer <token>" }
