import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isUserAuthenticated } from "../store/userStore";

export const PublicRoutes = () => {
  const location = useLocation();
  const isAuth = isUserAuthenticated();

  // Redirect to dashboard if user is already authenticated
  if (isAuth) {
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
