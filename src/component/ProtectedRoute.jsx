import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ requiredRole = null }) => {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!isAuthenticated) {
    return (
      <Navigate to="/login?expired=true" replace state={{ from: location }}/>
    );
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/quiz/start" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;