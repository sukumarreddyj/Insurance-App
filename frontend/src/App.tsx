import React from "react";
import AppRoutes from "./routes/AppRoutes";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      <header style={{ marginBottom: "20px" }}>
        <h2>Insurance Claim Portal</h2>
      </header>

      <AppRoutes />
    </div>
  );
}
