import { useState } from "react";
import api from "../api/axiosInstance";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { username, password });
      
      // Save token and role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      
      // --- THE FIX IS HERE ---
      // Redirect to "/" (Home) instead of "/dashboard"
      window.location.href = "/"; 
      
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      backgroundColor: "#e6f7ff"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
        minWidth: "300px"
      }}>
        <h1 style={{ color: "#1890ff", marginBottom: "20px" }}>🍬 Login</h1>
        
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ 
            display: "block", width: "100%", padding: "10px", marginBottom: "15px", 
            borderRadius: "5px", border: "1px solid #ccc", boxSizing: "border-box" 
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ 
            display: "block", width: "100%", padding: "10px", marginBottom: "20px", 
            borderRadius: "5px", border: "1px solid #ccc", boxSizing: "border-box" 
          }}
        />
        
        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            backgroundColor: "#1890ff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Sign In
        </button>

        <p style={{ marginTop: "15px", fontSize: "0.9rem" }}>
          Don't have an account? <a href="/register" style={{ color: "#1890ff" }}>Register here</a>
        </p>
      </div>
    </div>
  );
}

