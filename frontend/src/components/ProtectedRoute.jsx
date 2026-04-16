import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute({ requiredRole }) {
  const { isAuthenticated, authLoading, user } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <LoadingSpinner label="Checking session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requiredRole) {
    const roleString = typeof user?.role === "string" ? user.role : "";
    const isAdmin = roleString.includes("ROLE_ADMIN") || roleString.includes("ADMIN");
    if (requiredRole === "admin" && !isAdmin) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <Outlet />;
}

