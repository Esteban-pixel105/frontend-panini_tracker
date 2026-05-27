import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerEquipos } from "../../api/equiposApi";
import {
  obtenerLaminas,
  crearLamina,
  actualizarLamina,
  desactivarLamina,
} from "../../api/laminasApi";

function AdminLaminas() {
  const [laminas, setLaminas] = useState([]);
  const [equipos, setEquipos] = useState([]);

  const [formData, setFormData] = useState({
    numero: "",
    nombre_jugador: "",
    posicion: "",
    tipo_lamina: "Jugador",
    equipo_id: "",
  });

  const [laminaEditando, setLaminaEditando] = useState(null);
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

    if (error.response?.status === 401) {
      return "Tu sesión expiró o no estás autenticado. Inicia sesión nuevamente.";
    }

    if (error.response?.status === 403) {
      return "No tienes permisos para administrar láminas.";
    }

    if (error.message === "Network Error") {
      return "No se pudo conectar con el backend. Revisa que el servidor esté encendido.";
    }

    return "Ocurrió un error al gestionar láminas.";
  };

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [laminasData, equiposData] = await Promise.all([
        obtenerLaminas(),
        obtenerEquipos(),
      ]);

      setLaminas(laminasData || []);
      setEquipos(equiposData || []);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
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
      numero: "",
      nombre_jugador: "",
      posicion: "",
      tipo_lamina: "Jugador",
      equipo_id: "",
    });

    setLaminaEditando(null);
  };

  const validarFormulario = () => {
    if (!formData.numero) {
      return "El número de lámina es obligatorio.";
    }

    if (!formData.nombre_jugador.trim()) {
      return "El nombre de la lámina o jugador es obligatorio.";
    }

    if (!formData.tipo_lamina.trim()) {
      return "El tipo de lámina es obligatorio.";
    }

    if (!formData.equipo_id) {
      return "Debes seleccionar un equipo.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const mensajeValidacion = validarFormulario();

    if (mensajeValidacion) {
      alert(mensajeValidacion);
      return;
    }

    try {
      setGuardando(true);

      const datosLamina = {
        numero: Number(formData.numero),
        nombre_jugador: formData.nombre_jugador.trim(),
        posicion: formData.posicion.trim(),
        tipo_lamina: formData.tipo_lamina.trim(),
        equipo_id: Number(formData.equipo_id),
      };

      if (laminaEditando) {
        await actualizarLamina(laminaEditando.id, datosLamina);
      } else {
        await crearLamina(datosLamina);
      }

      limpiarFormulario();
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  const handleEditar = (lamina) => {
    setLaminaEditando(lamina);

    setFormData({
      numero: lamina.numero || "",
      nombre_jugador: lamina.nombre_jugador || "",
      posicion: lamina.posicion || "",
      tipo_lamina: lamina.tipo_lamina || "Jugador",
      equipo_id: lamina.equipo_id || lamina.equipo?.id || "",
    });
  };

  const handleDesactivar = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas desactivar esta lámina?"
    );

    if (!confirmar) return;

    try {
      setGuardando(true);

      await desactivarLamina(id);
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  const obtenerNombreEquipo = (lamina) => {
    if (lamina.equipo?.nombre) {
      return lamina.equipo.nombre;
    }

    const equipo = equipos.find((item) => item.id === lamina.equipo_id);
    return equipo?.nombre || "Sin equipo";
  };

  const obtenerBanderaEquipo = (lamina) => {
    if (lamina.equipo?.bandera) {
      return lamina.equipo.bandera;
    }

    const equipo = equipos.find((item) => item.id === lamina.equipo_id);
    return equipo?.bandera || "🏳️";
  };

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando láminas...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando las láminas registradas en el servidor.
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
            Error al cargar láminas
          </h1>

          <p className="mt-2 text-gray-500">{error}</p>

          <button
            type="button"
            onClick={cargarDatos}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </section>
    );
  }

  const totalLaminas = laminas.length;
  const totalJugadores = laminas.filter(
    (lamina) => lamina.tipo_lamina === "Jugador"
  ).length;
  const totalEscudos = laminas.filter(
    (lamina) => lamina.tipo_lamina === "Escudo"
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
          Gestión de láminas
        </h1>

        <p className="mt-2 text-gray-500">
          Crea, edita o desactiva las láminas del catálogo oficial del álbum.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total láminas</p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {totalLaminas}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Jugadores</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {totalJugadores}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Escudos</p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalEscudos}
          </h2>
        </article>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">
          {laminaEditando ? "Editar lámina" : "Crear nueva lámina"}
        </h2>

        {equipos.length === 0 && (
          <div className="mt-4 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
            No hay equipos disponibles. Primero crea equipos en el módulo de
            gestión de equipos.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Número
            </label>

            <input
              type="number"
              name="numero"
              value={formData.numero}
              onChange={handleChange}
              placeholder="Ej: 10"
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nombre jugador / lámina
            </label>

            <input
              type="text"
              name="nombre_jugador"
              value={formData.nombre_jugador}
              onChange={handleChange}
              placeholder="Ej: Luis Díaz o Escudo Colombia"
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Posición
            </label>

            <select
              name="posicion"
              value={formData.posicion}
              onChange={handleChange}
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            >
              <option value="">Sin posición</option>
              <option value="Arquero">Arquero</option>
              <option value="Defensa">Defensa</option>
              <option value="Mediocampista">Mediocampista</option>
              <option value="Delantero">Delantero</option>
              <option value="Especial">Especial</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Tipo
            </label>

            <select
              name="tipo_lamina"
              value={formData.tipo_lamina}
              onChange={handleChange}
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            >
              <option value="Jugador">Jugador</option>
              <option value="Escudo">Escudo</option>
              <option value="Especial">Especial</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Equipo
            </label>

            <select
              name="equipo_id"
              value={formData.equipo_id}
              onChange={handleChange}
              disabled={guardando || equipos.length === 0}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            >
              <option value="">Selecciona un equipo</option>

              {equipos.map((equipo) => (
                <option key={equipo.id} value={equipo.id}>
                  {equipo.bandera || "🏳️"} {equipo.sigla || "---"} -{" "}
                  {equipo.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-end gap-3 md:col-span-3">
            <button
              type="submit"
              disabled={guardando || equipos.length === 0}
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {guardando
                ? "Guardando..."
                : laminaEditando
                ? "Guardar cambios"
                : "Crear lámina"}
            </button>

            {laminaEditando && (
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
            Láminas registradas
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Mostrando {laminas.length} lámina(s).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="px-6 py-3">Número</th>
                <th className="px-6 py-3">Lámina</th>
                <th className="px-6 py-3">Equipo</th>
                <th className="px-6 py-3">Posición</th>
                <th className="px-6 py-3">Tipo</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {laminas.map((lamina) => (
                <tr key={lamina.id} className="text-sm">
                  <td className="px-6 py-4 font-bold text-gray-900">
                    #{lamina.numero}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {lamina.nombre_jugador}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    <span className="mr-2 text-lg">
                      {obtenerBanderaEquipo(lamina)}
                    </span>
                    {obtenerNombreEquipo(lamina)}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {lamina.posicion || "Sin posición"}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {lamina.tipo_lamina}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        lamina.activo
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {lamina.activo ? "Activa" : "Inactiva"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditar(lamina)}
                        disabled={guardando}
                        className="rounded-lg bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700 hover:bg-yellow-200 disabled:cursor-not-allowed"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDesactivar(lamina.id)}
                        disabled={guardando}
                        className="rounded-lg bg-red-100 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-200 disabled:cursor-not-allowed"
                      >
                        Desactivar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {laminas.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No hay láminas registradas todavía.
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
          Si desactivas una lámina, puede desaparecer de las consultas públicas
          dependiendo de cómo esté configurado el backend. Para reactivarla se
          necesitaría una ruta adicional o que el backend liste también láminas
          inactivas en modo administrador.
        </p>
      </div>
    </section>
  );
}

export default AdminLaminas;