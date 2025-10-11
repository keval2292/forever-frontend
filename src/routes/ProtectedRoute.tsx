import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // const { user } = useAuth();

  // If the user is not logged in → redirect to login page
  // if (!user) {
  //   return <Navigate to="/login" replace />;
  // }

  // If logged in → allow access
  return <>{children}</>;
};

export default ProtectedRoute;
