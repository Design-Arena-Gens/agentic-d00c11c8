import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>
        Loading account...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/account" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
