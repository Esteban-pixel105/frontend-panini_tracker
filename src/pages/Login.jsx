import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { iniciarSesion } from "../api/authApi";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    correo: "",
    password: "",
  });

  const [error, setError] = useState("");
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

    return "Ocurrió un error al iniciar sesión.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.correo.trim() || !formData.password.trim()) {
      setError("Debes ingresar correo y contraseña.");
      return;
    }

    try {
      setCargando(true);

      const data = await iniciarSesion({
        correo: formData.correo.trim(),
        password: formData.password,
      });

      /*
        El backend debería responder algo como:
        {
          mensaje: "...",
          token: "...",
          usuario: {
            id,
            nombre,
            correo,
            rol
          }
        }
      */

      if (!data.token) {
        setError("El backend no devolvió un token de autenticación.");
        return;
      }

      login(data.token, data.usuario);

      const rol = data.usuario?.rol;

      if (rol === "admin") {
        navigate("/admin");
      } else {
        navigate("/mi-coleccion");
      }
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
          Iniciar sesión
        </h1>

        <p className="mt-2 text-gray-500">
          Ingresa para administrar tu colección Panini.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {cargando ? "Ingresando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="font-medium text-blue-600">
            Regístrate
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;