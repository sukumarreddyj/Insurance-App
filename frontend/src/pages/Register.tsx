import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const res = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password })
    });

    if (!res.ok) {
      alert("Email already registered");
      return;
    }

    const user = await res.json();
    loginUser(user);
    navigate("/");
  };

  return (
    <div className="card">
      <h2 className="page-title">Create Account</h2>

      <label>Full Name</label>
      <input value={fullName} onChange={e => setFullName(e.target.value)} />

      <label>Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} />

      <label>Password</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />

      <button className="primary" style={{ marginTop: "10px" }} onClick={handleRegister}>
        Register
      </button>

      <p style={{ marginTop: "10px" }}>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
