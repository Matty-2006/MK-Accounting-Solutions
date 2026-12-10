import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

// Si no hay token, redirige al login. Si lo hay, muestra las rutas hijas.
const ProtectedRoute = () => {
  const { autenticado } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
