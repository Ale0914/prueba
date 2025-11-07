import React, { useEffect, useState } from "react";
import { obtenerArticulo } from "../services/articulo";
import { useParams, Link } from "react-router-dom";

export default function Detalle(){
  const { id } = useParams();
  const [art, setArt] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const a = await obtenerArticulo(id);
        setArt(a);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  if (!art) return <div className="p-6">Cargando...</div>;

  return (
    <div className="p-6 max-w-3xl">
      <img src={art.imagen|| "https://via.placeholder.com/600"} alt={art.nombre} className="w-full h-80 object-cover rounded" />
      <h1 className="mt-4 text-2xl font-bold">{art.nombre}</h1>
      <p className="text-gray-600 mt-2">{art.descripcion}</p>
      <p className="text-gray-600 mt-2">{art.descripcion2}</p>
      <p className="mt-4 font-semibold">Precio: ${art.precio}</p>
      <div className="mt-4 flex gap-2">
        <Link to={`/editar/${art.id}`} className="px-3 py-1 border rounded">Editar</Link>
        <Link to="/dashboard" className="px-3 py-1 border rounded">Volver</Link>
      </div>
    </div>
  );
}
