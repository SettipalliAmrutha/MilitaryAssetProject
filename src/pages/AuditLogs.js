import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const role = localStorage.getItem("role");
        const auth = localStorage.getItem("auth");

        const response = await fetch(
          `http://localhost:9093/audit?role=${role}`,
          {
            headers: { Authorization: auth || "" }
          }
        );

        if (response.ok) {
          const data = await response.json();
          setLogs(data);
        } else {
          console.error("Failed to fetch audit logs");
        }
      } catch (error) {
        console.error("Error fetching audit logs:", error);
      }
    };

    fetchLogs();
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
        <h2 style={headingStyle}>Audit Logs</h2>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Action</th>
              <th style={thStyle}>Performed By</th>
              <th style={thStyle}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, index) => (
              <tr key={log.id} style={{ background: index % 2 === 0 ? "#f2f6ff" : "#ffffff" }}>
                <td style={{ ...tdStyle, textAlign: "center", width: "60px" }}>{log.id}</td>
                <td style={tdStyle}>{log.action}</td>
                <td style={tdStyle}>{log.performedBy}</td>
                <td style={tdStyle}>{log.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AuditLogs;
