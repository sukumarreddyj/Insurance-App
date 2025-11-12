import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import ClaimWizard from "../pages/ClaimWizard";
import Success from "../pages/Success";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";



export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/claims/new" element={<ClaimWizard />} /> */}
      <Route 
      path="/claims/new"
      element={
        <ProtectedRoute>
          <ClaimWizard />
        </ProtectedRoute>
      }
    />

      <Route path="/claims/success" element={<Success />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    </Routes>
  );
}
