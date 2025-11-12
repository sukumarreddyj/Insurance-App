import React from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";


export default function Home() {

  const { user } = useContext(AuthContext);

  return (
    <div className="card">
      <h1 className="page-title">Welcome</h1>
      <p>Submit a new insurance claim step-by-step.</p>

      {user ? (
  <Link to="/claims/new">
    <button className="primary" style={{ marginTop: "15px" }}>
      Start a New Claim
    </button>
  </Link>
) : (
  <Link to="/login">
    <button className="primary" style={{ marginTop: "15px" }}>
      Login to Start Claim
    </button>
  </Link>
)}

    </div>
  );
}
