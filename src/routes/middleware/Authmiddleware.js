import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const Authmiddleware = ({ children, allowedRoles }) => {
  const location = useLocation();
  const role = localStorage.getItem("role");

  // Not logged in
  if (!role) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but role not allowed
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default Authmiddleware;
