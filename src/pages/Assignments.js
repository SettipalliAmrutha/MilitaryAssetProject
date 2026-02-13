import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [expended, setExpended] = useState([]);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const role = localStorage.getItem("role");
        const baseId = localStorage.getItem("baseId");
        const auth = localStorage.getItem("auth");

        const response = await fetch(
          `http://localhost:9093/assignment?role=${role}&baseId=${baseId}`,
          {
            headers: { Authorization: auth || "" }
          }
        );

        if (response.ok) {
          const data = await response.json();
          const assigned = data.filter(a => a.expended === false);
          const exp = data.filter(a => a.expended === true);

          setAssignments(assigned);
          setExpended(exp);
        } else {
          console.error("Failed to fetch assignments");
        }
      } catch (error) {
        console.error("Error fetching assignments:", error);
      }
    };

    fetchAssignments();
  }, []);

  const containerStyle = {
    padding: "20px",
    margin: "20px auto",
    maxWidth: "1100px",
    background: "#f9fbff",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  const headingStyle = {
    marginBottom: "15px",
    color: "#1e3a8a",
    textAlign: "center"
  };

  const subHeadingStyle = {
    margin: "20px 0 10px",
    color: "#1e3a8a"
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
        <h2 style={headingStyle}>Assignments & Expenditures</h2>

        <h3 style={subHeadingStyle}>Assigned Assets</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Asset</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Assigned To</th>
              <th style={thStyle}>Date</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a, index) => (
              <tr key={a.id} style={{ background: index % 2 === 0 ? "#f2f6ff" : "#ffffff" }}>
                <td style={{ ...tdStyle, textAlign: "center", width: "60px" }}>{a.id}</td>
                <td style={tdStyle}>{a.asset?.name}</td>
                <td style={tdStyle}>{a.quantity}</td>
                <td style={tdStyle}>{a.assignedTo?.username}</td>
                <td style={tdStyle}>{a.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 style={{ ...subHeadingStyle, marginTop: "30px" }}>Expended Assets</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Asset</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Date</th>
            </tr>
          </thead>
          <tbody>
            {expended.map((e, index) => (
              <tr key={e.id} style={{ background: index % 2 === 0 ? "#f2f6ff" : "#ffffff" }}>
                <td style={{ ...tdStyle, textAlign: "center", width: "60px" }}>{e.id}</td>
                <td style={tdStyle}>{e.asset?.name}</td>
                <td style={tdStyle}>{e.quantity}</td>
                <td style={tdStyle}>{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Assignments;
