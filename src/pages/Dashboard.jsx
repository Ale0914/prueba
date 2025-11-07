// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { listarArticulos, eliminarArticulo } from "../services/articulo";
import ArticleCard from "../components/ArticleCard";
import { Link } from "react-router-dom";

export default function Dashboard(){
  const [articulos, setArticulos] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const arr = await listarArticulos();
    setArticulos(arr);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm("Eliminar artículo?")) return;
    await eliminarArticulo(id);
    setArticulos(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Catálogo</h2>
        <Link to="/nuevo" className="px-3 py-1 border rounded">Agregar artículo</Link>
      </div>

      {loading ? <div>Cargando...</div> :
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {articulos.map(a => <ArticleCard key={a.id} articulo={a} onDelete={handleDelete} />)}
        </div>
      }
    </div>
  );
}
