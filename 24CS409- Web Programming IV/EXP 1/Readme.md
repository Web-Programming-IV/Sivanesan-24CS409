Exno:1 
INTRODUCTION TO MERN STACK Date:  
 
Aim 
To understand the MERN Stack architecture and set up the foundation of Pharma Stock 
Connect, a multi-store pharmacy inventory, sales and distributor management system, using 
MongoDB, Express.js, React.js and Node.js. 
 
Algorithm:
1. Install Node.js, npm and Git in the development environment. 
2. Create a project directory named pharmastock-connect with client and server folders. 
3. Create the frontend application using React and Vite. 
4. Create the backend application using Node.js and Express.js. 
5. Configure Express middleware (Helmet, CORS, JSON parsing) to handle requests 
securely and allow frontend communication. 
6. Store the MongoDB Atlas connection string and other settings in a .env file. 
7. Establish a connection between the backend and MongoDB Atlas using Mongoose. 
8. Create a health-check API endpoint at /api/v1/health. 
9. Develop a React component that calls the health endpoint using the Fetch API and 
displays the PharmaStock Connect status. 
10. Execute both servers and verify the application. 
 
Software Required 
• MongoDB 
• Node.js 
• Express.js 
• React 
 
Program 
1. Backend Program – server.js 
import "dotenv/config"; 
import app from "./app.js"; 
import { env } from "./config/env.js"; 
import { connectDB } from "./config/db.js"; 
const PORT = env.PORT || 5000; 
connectDB().then(() => { 
app.listen(PORT, () => { 
console.log(`Server running on port ${PORT}`); 
}); 
}); 
2. Backend Application – app.js 
import express from "express"; 
import helmet from "helmet"; 
import cors from "cors"; 
import morgan from "morgan"; 
import { env } from "./config/env.js"; 
import authRoutes from "./routes/authRoutes.js"; 
import { notFound, errorHandler } from "./middleware/errorHandler.js"; 
const app = express(); 
app.use(helmet()); 
app.use(cors({ origin: env.CLIENT_URL })); 
app.use(express.json({ limit: "10kb" })); 
if (env.NODE_ENV === "development") app.use(morgan("dev")); 
// Health check API 
app.get("/api/v1/health", (_req, res) => 
res.json({ success: true, data: { status: "ok" } }) 
); 
// Authentication routes 
app.use("/api/v1/auth", authRoutes); 
app.use(notFound); 
app.use(errorHandler); 
export default app; 
3. Database Connection – config/db.js 
import mongoose from "mongoose"; 
export async function connectDB() { 
try { 
await mongoose.connect(process.env.MONGODB_URI); 
console.log("MongoDB connected:", mongoose.connection.name); 
} catch (err) { 
console.error("MongoDB connection failed:", err.message); 
process.exit(1); 
} 
} 
4. Environment File – .env (values hidden) 
PORT=5000 
NODE_ENV=development 
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/p
harmastock?retryWrites=true&w=majority 
JWT_SECRET=<long_random_secret> 
JWT_EXPIRES_IN=7d 
CLIENT_URL=http://localhost:5173 
5. Frontend Program – App.jsx 
import React, { useEffect, useState } from "react"; 
function App() { 
const [health, setHealth] = useState(null); 
useEffect(() => { 
fetch("http://localhost:5000/api/v1/health") 
.then((response) => response.json()) 
.then((data) => setHealth(data)) 
.catch((error) => console.error(error)); 
}, []); 
return ( 
<div> 
<h1>PharmaStock Connect</h1> 
<h2>Multi-Store Pharmacy Inventory & Distributor Management</h2> 
{health ? ( 
<div> 
<h4>Application Modules</h4> 
<ul> 
<li>Authentication and User Management</li> 
<li>Shop Management</li> 
<li>Medicine Catalogue and Inventory</li> 
<li>POS Billing and Stock Verification</li> 
</ul> 
<p>Server status: {health.data.status}</p> 
</div> 
) : ( 
<p>Connecting to PharmaStock Connect server...</p> 
)} 
</div> 
); 
} 
export default App;

Result 
Thus, the foundation of the Pharma Stock Connect web application was successfully developed 
using the MERN Stack. The React frontend communicated with the Express backend, the 
backend was connected to MongoDB Atlas using Mongoose, and the health-check API 
confirmed that the application was running successfully.
