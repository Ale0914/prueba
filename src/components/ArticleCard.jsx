// src/components/ArticleCard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function ArticleCard({ articulo, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition">
      <img
        src={articulo.imagen || "https://via.placeholder.com/300"}
        alt={articulo.noxmbre}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold" style={{ color: "#4a8b2cff"}}>{articulo.nombre}</h3>
        <p className="text-gray-600">{articulo.descripcion}</p>
        <p className="text-blue-700 font-bold mt-2">${articulo.precio}</p>

        <div className="flex justify-between mt-4">
          <Link
            to={`/detalle/${articulo.id}`}
            className="text-sm text-blue-600 hover:underline"
          >
            Ver detalle
          </Link>
          <Link
            to={`/editar/${articulo.id}`}
            className="text-sm text-yellow-600 hover:underline"
          >
            Editar
          </Link>
          <button
            onClick={() => onDelete(articulo.id)}
            className="text-sm text-red-600 hover:underline"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
