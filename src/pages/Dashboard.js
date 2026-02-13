import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import NetMovement from "../components/NetMovement";

function Dashboard() {
  const [open, setOpen] = useState(false);
  const [summary, setSummary] = useState({
    openingBalance: 0,
    closingBalance: 0,
    netMovement: 0,
    assigned: 0,
    expended: 0,
    totalPurchased: 0,
    totalTransferredIn: 0,
    totalTransferredOut: 0,
    purchaseDetails: [],
    transferInDetails: [],
    transferOutDetails: []
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const role = localStorage.getItem("role");
        const baseId = localStorage.getItem("baseId");
        const auth = localStorage.getItem("auth");

        const response = await fetch(
          `http://localhost:9093/api/dashboard/net-movement?role=${role}&baseId=${baseId}`,
          {
            headers: {
              Authorization: auth || ""
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          setSummary(data);
        } else {
          console.error("Failed to fetch dashboard summary");
        }
      } catch (error) {
        console.error("Error fetching summary:", error);
      }
    };

    fetchSummary();
  }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Dashboard</h2>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

          <div style={cardStyle}>
            <h4>Opening Balance</h4>
            <p>{summary.openingBalance}</p>
          </div>

          <div style={cardStyle}>
            <h4>Closing Balance</h4>
            <p>{summary.closingBalance}</p>
          </div>

          <div style={cardStyle}>
            <h4>Net Movement</h4>
            <p
              style={{
                cursor: "pointer",
                color: "#1e3a8a",
                fontWeight: "bold"
              }}
              onClick={() => setOpen(true)}
            >
              {summary.netMovement}
            </p>
          </div>

          <div style={cardStyle}>
            <h4>Assigned</h4>
            <p>{summary.assigned}</p>
          </div>

          <div style={cardStyle}>
            <h4>Expended</h4>
            <p>{summary.expended}</p>
          </div>

        </div>

        {open && (
          <NetMovement
            close={() => setOpen(false)}
            summary={summary}
          />
        )}
      </div>
    </>
  );
}

const cardStyle = {
  flex: 1,
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "10px",
  textAlign: "center",
  backgroundColor: "#f9f9f9",
  boxShadow: "2px 2px 5px rgba(0,0,0,0.1)"
};

export default Dashboard;
