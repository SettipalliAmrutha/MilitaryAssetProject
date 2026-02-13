import { Navigate } from "react-router-dom";
function ProtectedRoute({ children, allowed }) {
  const role = localStorage.getItem("role");
  return allowed.includes(role) ? children : <Navigate to="/" />;
}
export default ProtectedRoute;