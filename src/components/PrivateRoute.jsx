import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("login");

  return isLoggedIn ? children : <Navigate to="/" replace />;
}

export default PrivateRoute;
