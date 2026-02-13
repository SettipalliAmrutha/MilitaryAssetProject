import { useState } from "react";
import "../styles/login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
   
    
    try {
      const authHeader = "Basic " + btoa(username + ":" + password);

     
      let role = "";
      let baseId = null;

      if (username === "admin") {
        role = "ADMIN";
      } else if (username === "commander") {
        role = "BASE_COMMANDER";
        baseId = 1;
      } else if (username === "logistics") {
        role = "LOGISTICS_OFFICER";
      }

      
      
      let url = `http://localhost:9093/api/dashboard/summary?role=${role}`;
      if (baseId !== null) {
        url += `&baseId=${baseId}`;
      }

      const response = await fetch(url, {
        headers: { Authorization: authHeader }
      });

      if (response.ok) {
        localStorage.setItem("auth", authHeader);
        localStorage.setItem("role", role);
        localStorage.setItem("baseId", baseId ?? "");

        window.location.href = "/dashboard";
      } else {
        alert("Invalid username or password");
      }

    } catch (error) {
      console.error("Login error:", error);
      
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Military Asset Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>

        
      </div>
    </div>
  );
}

export default Login;
