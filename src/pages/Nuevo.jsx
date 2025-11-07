// src/pages/Nuevo.jsx
import React, { useState } from "react";
import { crearArticulo } from "../services/articulo";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Nuevo(){
  const { user } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ nombre: "", descripcion: "",descripcion2: "", precio: "", imagen: "" });
  const [saving, setSaving] = useState(false);

  const onChange = e => setForm({...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await crearArticulo({ ...form, creadoPor: user.uid });
      nav("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error creando artículo");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Nuevo artículo</h2>
      <form onSubmit={handleSubmit} className="max-w-md bg-white p-4 rounded shadow">
        <label className="block mb-2">Nombre
          <input required name="nombre" value={form.nombre} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Descripción
          <textarea required name="descripcion" value={form.descripcion} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Descripción-2
          <textarea required name="descripcion2" value={form.descripcion2} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Precio
          <input required type="number" step="0.01" name="precio" value={form.precio} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <label className="block mb-2">Imagen (URL)
          <input name="imagen" value={form.imagen} onChange={onChange} className="w-full border p-2 rounded" />
        </label>
        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="px-3 py-1 bg-blue-600 text-white rounded">
            {saving ? "Guardando..." : "Crear"}
          </button>
        </div>
      </form>
    </div>
  );
}
