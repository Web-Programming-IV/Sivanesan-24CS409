import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) { const [user,setUser]=useState(null); const [token,setToken]=useState(localStorage.getItem('token')); const [loading,setLoading]=useState(true);
 useEffect(() => { const restore=async()=>{ if (!token) return setLoading(false); try { const {data}=await api.get('/auth/me'); setUser(data.data.user); } catch { setToken(null); } finally { setLoading(false); } }; restore(); }, [token]);
 const login=async (email,password)=>{ const {data}=await api.post('/auth/login',{email,password}); localStorage.setItem('token',data.data.token); localStorage.setItem('user',JSON.stringify(data.data.user)); setUser(data.data.user); setToken(data.data.token); return data.data.user; };
 const logout=async()=>{ try { await api.post('/auth/logout'); } finally { localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null); } };
 return <AuthContext.Provider value={{user,token,loading,login,logout}}>{children}</AuthContext.Provider>; }
export const useAuth=()=>useContext(AuthContext);
