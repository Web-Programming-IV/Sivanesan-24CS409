import { Routes, Route } from 'react-router-dom';
import Login from '../pages/auth/Login';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import Dashboard from '../pages/common/Dashboard';
import { Unauthorized, NotFound } from '../pages/common/StatusPages';
import { ShopList, OwnerShopsPage, UsersPage, EmployeesPage, AgentsPage, EmployeeDashboard } from '../pages/shops/ShopPages';
const roleRoutes = [['owner', 'owner'], ['employee', 'employee'], ['agent', 'agent'], ['distributor', 'distributor'], ['admin', 'super_admin']];
export default function AppRoutes() { return <Routes><Route path="/login" element={<Login />}/><Route element={<ProtectedRoute/>}><Route element={<DashboardLayout/>}>{roleRoutes.map(([path, role]) => <Route key={path} element={<RoleRoute roles={[role]}/> }><Route path={`/${path}/dashboard`} element={role === 'employee' ? <EmployeeDashboard/> : <Dashboard title={`${path[0].toUpperCase()}${path.slice(1)}`}/>}/></Route>)}<Route element={<RoleRoute roles={['super_admin']}/> }><Route path="/admin/shops" element={<ShopList admin/>}/><Route path="/admin/users" element={<UsersPage/>}/></Route><Route element={<RoleRoute roles={['owner']}/> }><Route path="/owner/shops" element={<OwnerShopsPage/>}/><Route path="/owner/employees" element={<EmployeesPage/>}/><Route path="/owner/agents" element={<AgentsPage/>}/></Route></Route></Route><Route path="/unauthorized" element={<Unauthorized/>}/><Route path="*" element={<NotFound/>}/></Routes>; }
