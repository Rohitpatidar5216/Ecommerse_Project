import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// const ProtectedRoute = ({
//     isAuthenticated,
//     children,
//     redirect = "/login",
//   }) => {
//     if (!isAuthenticated) {
//       return <Navigate to={redirect} />;
//     }else{
//       return children ? children : <Outlet />
//     }
    
// };

const ProtectedRoute = ({
  isAuthenticated,
  isAdmin,
  adminRoute,
  children,
  redirect = "/login",
}) => {
  if (!isAuthenticated) {
    return <Navigate to={redirect} />;
  }

  if (adminRoute && !isAdmin) {
    return <Navigate to={"/customer"} />;
  }

  return children ? children : <Outlet />
  
};

export default ProtectedRoute;