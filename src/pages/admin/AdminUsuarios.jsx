import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerUsuarios } from "../../api/usuariosApi";

function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const obtenerMensajeError = (error) => {
    if (error.response?.data?.mensaje) {
      return error.response.data.mensaje;
    }

    if (error.response?.data?.error) {
      return error.response.data.error;
    }

    if (error.response?.status === 403) {
      return "No tienes permisos para consultar los usuarios. Debes entrar como administrador.";
    }

    if (error.response?.status === 401) {
      return "Tu sesión expiró o no estás autenticado. Inicia sesión nuevamente.";
    }

    if (error.message === "Network Error") {
      return "No se pudo conectar con el backend. Revisa que el servidor esté encendido.";
    }

    return "Ocurrió un error al cargar los usuarios.";
  };

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      setError("");

      const data = await obtenerUsuarios();
      setUsuarios(data || []);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando usuarios...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando los usuarios registrados en el servidor.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6">
        <Link
          to="/admin"
          className="inline-flex rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          ← Volver al panel de administración
        </Link>

        <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-red-600">
            Error al cargar usuarios
          </h1>

          <p className="mt-2 text-gray-500">{error}</p>

          <button
            type="button"
            onClick={cargarUsuarios}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </section>
    );
  }

  const totalUsuarios = usuarios.length;
  const totalAdmins = usuarios.filter((usuario) => usuario.rol === "admin").length;
  const totalColeccionistas = usuarios.filter(
    (usuario) => usuario.rol === "coleccionista"
  ).length;

  return (
    <section className="space-y-8">
      <Link
        to="/admin"
        className="inline-flex rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
      >
        ← Volver al panel de administración
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Usuarios registrados
        </h1>

        <p className="mt-2 text-gray-500">
          Consulta los usuarios registrados en la plataforma y revisa su rol
          dentro del sistema.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total usuarios</p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {totalUsuarios}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Administradores</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {totalAdmins}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Coleccionistas</p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalColeccionistas}
          </h2>
        </article>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">
            Lista de usuarios
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Mostrando {usuarios.length} usuario(s).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Nombre</th>
                <th className="px-6 py-3">Correo</th>
                <th className="px-6 py-3">Rol</th>
                <th className="px-6 py-3">Fecha creación</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {usuarios.map((usuario) => (
                <tr key={usuario.id} className="text-sm">
                  <td className="px-6 py-4 text-gray-600">
                    #{usuario.id}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {usuario.nombre}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {usuario.correo}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        usuario.rol === "admin"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {usuario.rol}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {usuario.fecha_creacion
                      ? new Date(usuario.fecha_creacion).toLocaleDateString()
                      : usuario.createdAt
                      ? new Date(usuario.createdAt).toLocaleDateString()
                      : "Sin fecha"}
                  </td>
                </tr>
              ))}

              {usuarios.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No hay usuarios registrados todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminUsuarios;