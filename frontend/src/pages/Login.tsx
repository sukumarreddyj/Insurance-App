import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      alert("Invalid email or password");
      return;
    }

    const user = await res.json();
    loginUser(user);
    navigate("/");
  };

  return (
    <div className="card">
      <h2 className="page-title">Login</h2>

      <label>Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} />

      <label>Password</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />

      <button className="primary" style={{ marginTop: "10px" }} onClick={handleLogin}>
        Login
      </button>

      <p style={{ marginTop: "10px" }}>
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
