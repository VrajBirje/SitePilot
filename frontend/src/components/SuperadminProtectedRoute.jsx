import { Navigate } from 'react-router-dom';

export default function SuperadminProtectedRoute({ children }) {
  const isSuper = localStorage.getItem('superadmin') === 'true';
  if (!isSuper) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
}
