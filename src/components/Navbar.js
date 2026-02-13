import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");

  return (
    <div style={navStyle}>
      <h3 style={{ color: "white" }}>Military Assets</h3>

      <div>

        {/* Dashboard - All Roles */}
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        {/* Purchases - ADMIN + LOGISTICS + BASE_COMMANDER */}
        {(role === "ADMIN" ||
          role === "LOGISTICS_OFFICER" ||
          role === "BASE_COMMANDER") && (
          <Link to="/purchases" style={linkStyle}>
            Purchases
          </Link>
        )}

        {/* Transfers - ADMIN + LOGISTICS + BASE_COMMANDER */}
        {(role === "ADMIN" ||
          role === "LOGISTICS_OFFICER" ||
          role === "BASE_COMMANDER") && (
          <Link to="/transfers" style={linkStyle}>
            Transfers
          </Link>
        )}

        {/* Assignments - ADMIN + BASE_COMMANDER only */}
        {(role === "ADMIN" ||
          role === "BASE_COMMANDER") && (
          <Link to="/assignments" style={linkStyle}>
            Assignments
          </Link>
        )}

        {/* Audit - ADMIN only */}
        {role === "ADMIN" && (
          <Link to="/audit" style={linkStyle}>
            Audit Logs
          </Link>
        )}

        <button onClick={logout} style={btnStyle}>
          Logout
        </button>
      </div>
    </div>
  );
}

function logout() {
  localStorage.clear();
  window.location.href = "/";
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 20px",
  background: "#1e3a8a"
};

const linkStyle = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none"
};

const btnStyle = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer"
};

export default Navbar;
