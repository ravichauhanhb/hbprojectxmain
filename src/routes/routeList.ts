import { lazy } from "react";

export const publicRouteList: Array<{ path: string; element: any }> = [
  {
    path: "/login",
    element: lazy(() => import("../pages/Login")),
  },
  {
    path: "/register",
    element: lazy(() => import("../pages/Register")),
  },
  {
    path: "/forgotPassword",
    element: lazy(() => import("../pages/ForgotPassword")),
  },
  {
    path: "/changePassword/:token",
    element: lazy(() => import("../pages/ChangePassword/index")),
  },
  {
    path: "/",
    element: lazy(() => import("../pages/Login")),
  },
];

export const protectedRouteList: Array<{ path: string; element: any }> = [
  {
    path: "/dashboard",
    element: lazy(() => import("../pages/Dashboard")),
  },
];
