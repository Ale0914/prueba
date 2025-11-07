// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="text-xl font-bold hover:text-gray-200">
          MiniStore 🛒
        </Link>
        <Link to="/nuevo" className="hover:text-gray-200">
          Nuevo Artículo
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <>
            <span className="text-sm">
              👤 {user.displayName || "Usuario"}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Cerrar sesión
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
