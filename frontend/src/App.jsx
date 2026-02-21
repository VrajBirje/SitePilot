import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Websites from './pages/Websites';
import WebsiteDetail from './pages/WebsiteDetail';
import Builder from './pages/Builder';
import Versions from './pages/Versions';
import Branding from './pages/Branding';
import Domains from './pages/Domains';
import Deployments from './pages/Deployments';
import Team from './pages/Team';
import Analytics from './pages/Analytics';
import Billing from './pages/Billing';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="websites" element={<Websites />} />
          <Route path="websites/:id" element={<WebsiteDetail />} />
          <Route path="websites/:id/builder" element={<Builder />} />
          <Route path="websites/:id/versions" element={<Versions />} />
          <Route path="branding" element={<Branding />} />
          <Route path="domains" element={<Domains />} />
          <Route path="deployments" element={<Deployments />} />
          <Route path="team" element={<Team />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="billing" element={<Billing />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
