import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Transfer() {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    const fetchTransfers = async () => {
      try {
        const role = localStorage.getItem("role");
        const baseId = localStorage.getItem("baseId");
        const auth = localStorage.getItem("auth");

        const response = await fetch(
          `http://localhost:9093/transfer?role=${role}&baseId=${baseId}`,
          {
            headers: { Authorization: auth || "" }
          }
        );

        if (response.ok) {
          const data = await response.json();
          setTransfers(data);
        } else {
          console.error("Failed to fetch transfers");
        }
      } catch (error) {
        console.error("Error fetching transfers:", error);
      }
    };

    fetchTransfers();
  }, []);

  const containerStyle = {
    padding: "20px",
    margin: "20px auto",
    maxWidth: "1000px",
    background: "#f9fbff",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  const headingStyle = {
    marginBottom: "15px",
    color: "#1e3a8a",
    textAlign: "center"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "15px"
  };

  const thStyle = {
    backgroundColor: "#1e3a8a",
    color: "white",
    padding: "12px",
    textAlign: "left"
  };

  const tdStyle = {
    padding: "10px",
    borderBottom: "1px solid #ddd",
    color: "#333"
  };

  return (
    <>
      <Navbar />
      <div style={containerStyle}>
        <h2 style={headingStyle}>Transfers</h2>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Asset</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>From Base</th>
              <th style={thStyle}>To Base</th>
            </tr>
          </thead>
          <tbody>
            {transfers.map((t, index) => (
              <tr key={t.id} style={{ background: index % 2 === 0 ? "#f2f6ff" : "#ffffff" }}>
                <td style={{ ...tdStyle, textAlign: "center", width: "60px" }}>{t.id}</td>
                <td style={tdStyle}>{t.asset?.name}</td>
                <td style={tdStyle}>{t.quantity}</td>
                <td style={tdStyle}>{t.date}</td>
                <td style={tdStyle}>{t.fromBase?.name}</td>
                <td style={tdStyle}>{t.toBase?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Transfer;
