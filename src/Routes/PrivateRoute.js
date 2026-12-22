import React from "react";
import { Navigate } from "react-router";

// Guards everything under App's "/NBASecurityAdmin/*" route: without a token
// the user is sent back to the login page, as before.
const PrivateRoute = ({ children }) => {
  const token = JSON.parse(localStorage.getItem("token"));
  return token ? children : <Navigate to="/" replace />;
};
export default PrivateRoute;
