// src/pages/Editar.jsx
import React, { useEffect, useState } from "react";
import { obtenerArticulo, actualizarArticulo } from "../services/articulo";
import { useParams, useNavigate } from "react-router-dom";

export default function Editar(){
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const a = await obtenerArticulo(id);
        setForm(a);
      } catch (err) {
        alert("No se encontró el artículo");
        nav("/dashboard");
      }
    })();
  }, [id, nav]);

  if (!form) return <div className="p-6">Cargando...</div>;

  const onChange = e => setForm({...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await actualizarArticulo(id, { nombre: form.nombre, descripcion: form.descripcion, precio: form.precio, imagen: form.imagen });
      nav("/detalle/" + id);
    } catch (err) {
      console.error(err);
      alert("Error actualizando");
    } finally { setSaving(false); }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Editar artículo</h2>
      <form onSubmit={handleSubmit} className="max-w-md bg-white p-4 rounded shadow">
        <label className="block mb-2">Nombre
          <input required name="nombre" value={form.nombre} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Descripción
          <textarea required name="descripcion" value={form.descripcion} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Precio
          <input required type="number" step="0.01" name="precio" value={form.precio} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Imagen (URL)
          <input name="imagen" value={form.imagen} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="px-3 py-1 bg-blue-600 text-white rounded">
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
