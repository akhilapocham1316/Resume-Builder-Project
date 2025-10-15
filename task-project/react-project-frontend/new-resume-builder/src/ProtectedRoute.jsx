import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {

  const isLogged = localStorage.getItem("IsLoggedIn");

  if (!isLogged) {
    return <Navigate to="/"/>
  };
  return children;
};

export default ProtectedRoute;
