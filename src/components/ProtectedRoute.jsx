// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // Si el usuario no está autenticado, redirige a /login
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Si está autenticado, muestra el contenido protegido
  return children;
}
