import { Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ProtectedRoutes } from "./ProtectedRoutes";
import { PublicRoutes } from "./PublicRoutes";
import { publicRouteList, protectedRouteList } from "./routeList";
import RouteLoader from "../components/common/loader";

const AppRoutes = () => {
  return (
    <Router>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* Public Routes - Redirect to dashboard if already authenticated */}
          <Route element={<PublicRoutes />}>
            {publicRouteList.map((route, index) => (
              <Route
                key={"publicRouteList" + index}
                path={route.path}
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <route.element />
                  </Suspense>
                }
              />
            ))}
          </Route>

          {/* Protected Routes - Redirect to login if not authenticated */}
          <Route element={<ProtectedRoutes />}>
            {protectedRouteList.map((route, index) => (
              <Route
                key={"protectedRouteList" + index}
                path={route.path}
                element={
                  <Suspense fallback={<RouteLoader />}>
                    <route.element />
                  </Suspense>
                }
              />
            ))}
          </Route>

          {/* 404 Route - Redirect to login for unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
