import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isUserAuthenticated } from "../store/userStore";

export const ProtectedRoutes = () => {
  const location = useLocation();
  const isAuth = isUserAuthenticated();

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
