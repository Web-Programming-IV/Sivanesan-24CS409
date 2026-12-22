Exno:3 
BUILDING THE FRONTEND WITH REACT 
 
Aim 
To design and develop an interactive Pharma Stock Connect frontend using React components, 
JSX, state management and event handling for user login and a role-based dashboard. 
 
Algorithm 
1. Create a React application using Vite and install React Router, Axios and Tailwind 
CSS. 
2. Create an Axios service that reads the API base URL from the environment, attaches 
the JWT token to every request and handles 401 responses. 
3. Create an AuthContext using createContext, and initialize the user, token and loading 
state with the useState hook. 
4. Restore the logged-in session on page load using the useEffect hook and the /auth/me 
API. 
5. Create a functional component named Login with state variables for email, password, 
error message and busy status. 
6. Design the sign-in form interface using JSX and Tailwind CSS. 
7. Handle form submission using an event handler that calls the login function and 
redirects the user to the dashboard of their role. 
8. Create a DashboardLayout component with a sidebar whose navigation links depend 
on the user role, displayed using the map() function. 
9. Display the user's name and role in the top bar and handle the Logout button click 
event. 
10. Execute the React application and verify the login page and dashboard layout. 
 
Software Required 
• MongoDB 
• Node.js 
• Express.js 
• React 
 
Program 
1. Login Component – pages/auth/Login.jsx 
import { useState } from "react"; 
import { Navigate, useNavigate } from "react-router-dom"; 
import { useAuth } from "../../context/AuthContext"; 
const dashboard = (role) => 
`/${role === "super_admin" ? "admin" : role}/dashboard`; 
export default function Login() { 
const { user, login } = useAuth(); 
const nav = useNavigate(); 
const [email, setEmail] = useState(""); 
const [password, setPassword] = useState(""); 
const [error, setError] = useState(""); 
const [busy, setBusy] = useState(false); 
if (user) return <Navigate to={dashboard(user.role)} replace />; 
const submit = async (e) => { 
e.preventDefault(); 
setBusy(true); 
setError(""); 
try { 
const logged = await login(email, password); 
nav(dashboard(logged.role), { replace: true }); 
} catch (err) { 
setError(err.response?.data?.message || "Unable to sign in"); 
} finally { 
setBusy(false); 
} 
}; 
return ( 
<main className="grid min-h-screen place-items-center p-4"> 
<form onSubmit={submit} className="w-full max-w-md rounded-xl bg-white p-8 
shadow"> 
<h1 className="text-2xl font-bold">Welcome back</h1> 
<p className="mb-6 text-slate-500">Sign in to PharmaStock Connect</p> 
{error && ( 
<p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p> 
)} 
<label className="block text-sm font-medium"> 
Email 
<input type="email" required value={email} 
onChange={(e) => setEmail(e.target.value)} 
className="mt-1 w-full rounded border p-2" /> 
</label> 
<label className="mt-4 block text-sm font-medium"> 
Password 
<input type="password" required value={password} 
onChange={(e) => setPassword(e.target.value)} 
className="mt-1 w-full rounded border p-2" /> 
</label> 
<button disabled={busy} 
className="mt-6 w-full rounded bg-brand-600 p-2 text-white disabled:opacity
60"> 
{busy ? "Signing in…" : "Sign in"} 
</button> 
</form> 
</main> 
); 
} 
2. Authentication Context – context/AuthContext.jsx 
import { createContext, useContext, useEffect, useState } from "react"; 
import api from "../services/api"; 
const AuthContext = createContext(null); 
export function AuthProvider({ children }) { 
const [user, setUser] = useState(null); 
const [token, setToken] = useState(localStorage.getItem("token")); 
const [loading, setLoading] = useState(true); 
// Restore the session when the app loads 
useEffect(() => { 
const restore = async () => { 
if (!token) return setLoading(false); 
try { 
const { data } = await api.get("/auth/me"); 
setUser(data.data.user); 
} catch { 
setToken(null); 
} finally { 
setLoading(false); 
} 
}; 
restore(); 
}, [token]); 
const login = async (email, password) => { 
const { data } = await api.post("/auth/login", { email, password }); 
localStorage.setItem("token", data.data.token); 
localStorage.setItem("user", JSON.stringify(data.data.user)); 
setUser(data.data.user); 
setToken(data.data.token); 
return data.data.user; 
}; 
const logout = async () => { 
try { 
await api.post("/auth/logout"); 
} finally { 
localStorage.removeItem("token"); 
localStorage.removeItem("user"); 
setToken(null); 
setUser(null); 
} 
}; 
return ( 
<AuthContext.Provider value={{ user, token, loading, login, logout }}> 
{children} 
</AuthContext.Provider> 
); 
} 
export const useAuth = () => useContext(AuthContext); 
3. Dashboard Layout – layouts/DashboardLayout.jsx 
import { LogOut, Pill } from "lucide-react"; 
import { Link, Outlet } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext"; 
export default function DashboardLayout() { 
const { user, logout } = useAuth(); 
const links = { 
super_admin: [ 
["/admin/dashboard", "Dashboard"], 
["/admin/shops", "Shops"], 
["/admin/users", "Users"], 
], 
owner: [ 
["/owner/dashboard", "Dashboard"], 
["/owner/shops", "Shops"], 
["/owner/employees", "Employees"], 
["/owner/agents", "Agents"], 
], 
employee: [["/employee/dashboard", "My shop"]], 
agent: [["/agent/dashboard", "Dashboard"]], 
distributor: [["/distributor/dashboard", "Dashboard"]], 
}; 
return ( 
<div className="min-h-screen md:flex"> 
<aside className="bg-slate-900 p-6 text-white md:w-64"> 
<div className="flex items-center gap-2 text-xl font-bold"> 
<Pill /> PharmaStock 
</div> 
<nav className="mt-8 space-y-2"> 
{links[user.role].map(([to, label]) => ( 
<Link className="block rounded px-2 py-2 text-sm text-slate-200 hover:bg
slate-800" 
to={to} key={to}> 
{label} 
</Link> 
))} 
</nav> 
</aside> 
<main className="flex-1"> 
<header className="flex items-center justify-between border-b bg-white px-6 py
4"> 
<div> 
<p className="font-semibold">{user.name}</p> 
<p className="text-sm capitalize text-slate-500"> 
{user.role.replace("_", " ")} 
</p> 
</div> 
<button onClick={logout} 
className="flex items-center gap-2 rounded bg-slate-100 px-3 py-2 text
sm"> 
<LogOut size={16} /> 
Logout 
</button> 
</header> 
<section className="p-6"> 
<Outlet /> 
</section> 
</main> 
</div> 
); 
} 
4. API Service – services/api.js 
import axios from "axios"; 
const api = axios.create({ 
baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1", 
}); 
// Attach the JWT token to every request 
api.interceptors.request.use((config) => { 
const token = localStorage.getItem("token"); 
if (token) config.headers.Authorization = `Bearer ${token}`; 
return config; 
}); 
// On 401, clear the session and return to the login page 
api.interceptors.response.use( 
(response) => response, 
(error) => { 
if (error.response?.status === 401) { 
localStorage.removeItem("token"); 
localStorage.removeItem("user"); 
if (location.pathname !== "/login") location.assign("/login"); 
} 
return Promise.reject(error); 
} 
); 

Result 
Thus, the Pharma Stock Connect frontend was developed successfully using React. The login 
component, authentication context and role-based dashboard layout used JSX, state hooks, 
effects and event handling to communicate with the Express backend.  
export default api; 
 
