import React from "react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="card">
      <h1 className="page-title">Claim Submitted ✅</h1>
      <p>Your claim is under review.</p>

      <Link to="/">
        <button className="primary" style={{ marginTop: "15px" }}>
          Back Home
        </button>
      </Link>
    </div>
  );
}
