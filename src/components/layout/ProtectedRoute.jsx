import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const rol = user?.rol || user?.role;

  if (allowedRoles.length > 0 && !allowedRoles.includes(rol)) {
    if (rol === "admin") {
      return <Navigate to="/admin" replace />;
    }

    if (rol === "coleccionista") {
      return <Navigate to="/mi-coleccion" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;