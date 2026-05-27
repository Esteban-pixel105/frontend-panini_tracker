import { useEffect, useState } from "react";
import {
  obtenerEquipos,
  crearEquipo,
  actualizarEquipo,
  desactivarEquipo,
} from "../../api/equiposApi";

function AdminEquipos() {
  const [equipos, setEquipos] = useState([]);
  const [formData, setFormData] = useState({
    nombre: "",
    grupo: "",
    sigla: "",
    bandera: "",
  });

  const [equipoEditando, setEquipoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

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

    return "Ocurrió un error al gestionar equipos.";
  };

  const cargarEquipos = async () => {
    try {
      setCargando(true);
      setError("");

      const data = await obtenerEquipos();
      setEquipos(data);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEquipos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const limpiarFormulario = () => {
    setFormData({
      nombre: "",
      grupo: "",
      sigla: "",
      bandera: "",
    });

    setEquipoEditando(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre.trim() || !formData.sigla.trim()) {
      alert("El nombre y la sigla son obligatorios.");
      return;
    }

    try {
      setGuardando(true);

      const datosEquipo = {
        nombre: formData.nombre.trim(),
        grupo: formData.grupo.trim(),
        sigla: formData.sigla.trim().toUpperCase(),
        bandera: formData.bandera.trim(),
      };

      if (equipoEditando) {
        await actualizarEquipo(equipoEditando.id, datosEquipo);
      } else {
        await crearEquipo(datosEquipo);
      }

      limpiarFormulario();
      await cargarEquipos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  const handleEditar = (equipo) => {
    setEquipoEditando(equipo);

    setFormData({
      nombre: equipo.nombre || "",
      grupo: equipo.grupo || "",
      sigla: equipo.sigla || "",
      bandera: equipo.bandera || "",
    });
  };

  const handleDesactivar = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas desactivar este equipo?"
    );

    if (!confirmar) return;

    try {
      setGuardando(true);

      await desactivarEquipo(id);
      await cargarEquipos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando equipos...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando los equipos registrados en el servidor.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">
          Error al cargar equipos
        </h1>

        <p className="mt-2 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={cargarEquipos}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Reintentar
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Gestión de equipos
        </h1>

        <p className="mt-2 text-gray-500">
          Desde esta sección el administrador puede crear, editar o desactivar
          equipos del catálogo oficial.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">
          {equipoEditando ? "Editar equipo" : "Crear nuevo equipo"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nombre del equipo
            </label>

            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Colombia"
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Grupo
            </label>

            <input
              type="text"
              name="grupo"
              value={formData.grupo}
              onChange={handleChange}
              placeholder="Ej: A"
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Sigla
            </label>

            <input
              type="text"
              name="sigla"
              value={formData.sigla}
              onChange={handleChange}
              placeholder="Ej: COL"
              maxLength={3}
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 uppercase outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Bandera
            </label>

            <input
              type="text"
              name="bandera"
              value={formData.bandera}
              onChange={handleChange}
              placeholder="Ej: 🇨🇴"
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-4">
            <button
              type="submit"
              disabled={guardando}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {guardando
                ? "Guardando..."
                : equipoEditando
                ? "Guardar cambios"
                : "Crear equipo"}
            </button>

            {equipoEditando && (
              <button
                type="button"
                onClick={limpiarFormulario}
                disabled={guardando}
                className="rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-800 hover:bg-gray-300 disabled:cursor-not-allowed"
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">
            Equipos registrados
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Mostrando {equipos.length} equipo(s) activos.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="px-6 py-3">Bandera</th>
                <th className="px-6 py-3">Sigla</th>
                <th className="px-6 py-3">Equipo</th>
                <th className="px-6 py-3">Grupo</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {equipos.map((equipo) => (
                <tr key={equipo.id} className="text-sm">
                  <td className="px-6 py-4 text-2xl">
                    {equipo.bandera || "🏳️"}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      {equipo.sigla || "---"}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {equipo.nombre}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {equipo.grupo ? `Grupo ${equipo.grupo}` : "Sin grupo"}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        equipo.activo
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {equipo.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditar(equipo)}
                        disabled={guardando}
                        className="rounded-lg bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700 hover:bg-yellow-200 disabled:cursor-not-allowed"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDesactivar(equipo.id)}
                        disabled={guardando}
                        className="rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-200 disabled:cursor-not-allowed"
                      >
                        Desactivar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {equipos.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No hay equipos registrados todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border bg-yellow-50 p-5 text-sm text-yellow-800">
        <p className="font-semibold">Nota:</p>
        <p className="mt-1">
          Tu backend lista únicamente equipos activos. Por eso, cuando
          desactivas un equipo, desaparece de esta tabla. Para poder reactivarlo
          desde el frontend, el backend necesitaría una ruta que liste también
          equipos inactivos.
        </p>
      </div>
    </section>
  );
}

export default AdminEquipos;