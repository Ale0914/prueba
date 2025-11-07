import React from "react";
import BotonGoogle from "../components/BotonGoogle";

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Iniciar sesión
        </h1>

        {/* Aquí puedes tener tu formulario normal */}
        <form className="flex flex-col gap-4 mb-6">
          <input
            type="email"
            placeholder="Correo electrónico"
            className="border border-gray-300 p-2 rounded-lg"
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="border border-gray-300 p-2 rounded-lg"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
            Iniciar sesión
          </button>
        </form>

        {/* Botón de Google */}
        <BotonGoogle />
      </div>
    </div>
  );
}
