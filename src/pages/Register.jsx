import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registrarUsuario } from "../api/authApi";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    password: "",
    confirmarPassword: "",
  });

  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const obtenerMensajeError = (error) => {
    if (error.response?.data?.mensaje) {
      return error.response.data.mensaje;
    }

    if (error.response?.data?.error) {
      return error.response.data.error;
    }

    if (error.message === "Network Error") {
      return "No se pudo conectar con el backend. Revisa que el servidor esté encendido.";
    }

    return "Ocurrió un error al registrar el usuario.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMensajeExito("");

    if (
      !formData.nombre.trim() ||
      !formData.correo.trim() ||
      !formData.password.trim() ||
      !formData.confirmarPassword.trim()
    ) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (formData.password !== formData.confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setCargando(true);

      await registrarUsuario({
        nombre: formData.nombre.trim(),
        correo: formData.correo.trim(),
        password: formData.password,
      });

      setMensajeExito("Usuario registrado correctamente. Redirigiendo al login...");

      setFormData({
        nombre: "",
        correo: "",
        password: "",
        confirmarPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="mx-auto max-w-md">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          Crear cuenta
        </h1>

        <p className="mt-2 text-gray-500">
          Regístrate como coleccionista para empezar a controlar tu álbum.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {mensajeExito && (
          <div className="mt-4 rounded-lg bg-green-100 px-4 py-3 text-sm text-green-700">
            {mensajeExito}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nombre completo
            </label>

            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Esteban García"
              disabled={cargando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Correo
            </label>

            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              placeholder="usuario@correo.com"
              disabled={cargando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Contraseña
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              disabled={cargando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Confirmar contraseña
            </label>

            <input
              type="password"
              name="confirmarPassword"
              value={formData.confirmarPassword}
              onChange={handleChange}
              placeholder="********"
              disabled={cargando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {cargando ? "Registrando..." : "Registrarme"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="font-medium text-blue-600">
            Inicia sesión
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;