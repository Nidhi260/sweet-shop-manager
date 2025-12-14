import { useState } from "react";
import api from "../api/axiosInstance";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await api.post("/auth/register", { username, password });
      alert("Registration successful! Please login.");
      
      // FIX: Redirect to /login instead of /
      window.location.href = "/login"; 
      
    } catch (err) {
      alert("Registration failed. Username might be taken.");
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
      <h1 style={{ marginBottom: "20px", color: "#1890ff" }}>🍬 Sweet Shop Register</h1>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "300px",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ padding: "10px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ padding: "10px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          onClick={register}
          style={{
            padding: "10px",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#1890ff",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Register
        </button>
        
        {/* ADD THIS LINK so you can go to login if you already have an account */}
        <p style={{textAlign: 'center', marginTop: '10px'}}>
            Already have an account? <a href="/login" style={{color: '#1890ff'}}>Login here</a>
        </p>
      </div>
    </div>
  );
}