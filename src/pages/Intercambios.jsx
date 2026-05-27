import { useEffect, useMemo, useState } from "react";
import { obtenerMiColeccion } from "../api/coleccionApi";
import {
  obtenerIntercambiosEnviados,
  obtenerIntercambiosRecibidos,
  crearIntercambio,
  aceptarIntercambio,
  rechazarIntercambio,
  cancelarIntercambio,
  buscarCandidatosIntercambio,
} from "../api/intercambiosApi";



function Intercambios() {
  const [coleccion, setColeccion] = useState([]);
  const [enviados, setEnviados] = useState([]);
  const [recibidos, setRecibidos] = useState([]);
  const [candidatos, setCandidatos] = useState([]);

  const [formData, setFormData] = useState({
    usuario_receptor_id: "",
    lamina_ofrecida_id: "",
    lamina_solicitada_id: "",
  });

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  const cargarCandidatos = async () => {
    if (!formData.lamina_ofrecida_id || !formData.lamina_solicitada_id) {
      setCandidatos([]);
      return;
    }

    try {
      const data = await buscarCandidatosIntercambio(
        formData.lamina_ofrecida_id,
        formData.lamina_solicitada_id
      );

      setCandidatos(data);
    } catch (error) {
      console.error("Error cargando candidatos:", error);
      setCandidatos([]);
    }
  };

  cargarCandidatos();
}, [formData.lamina_ofrecida_id, formData.lamina_solicitada_id]);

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

    return "Ocurrió un error en el módulo de intercambios.";
  };

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [coleccionData, enviadosData, recibidosData] = await Promise.all([
        obtenerMiColeccion(),
        obtenerIntercambiosEnviados(),
        obtenerIntercambiosRecibidos(),
      ]);

      setColeccion(coleccionData);
      setEnviados(enviadosData);
      setRecibidos(recibidosData);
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

  const laminasRepetidas = useMemo(() => {
    return coleccion.filter((lamina) => lamina.tiene && lamina.repetidas > 0);
  }, [coleccion]);

  const laminasFaltantes = useMemo(() => {
    return coleccion.filter((lamina) => !lamina.tiene);
  }, [coleccion]);

  const todosLosIntercambios = [...enviados, ...recibidos];

  const totalPendientes = todosLosIntercambios.filter(
    (intercambio) => intercambio.estado === "pendiente"
  ).length;

  const totalAceptados = todosLosIntercambios.filter(
    (intercambio) => intercambio.estado === "aceptado"
  ).length;

  const totalRechazados = todosLosIntercambios.filter(
    (intercambio) => intercambio.estado === "rechazado"
  ).length;

  const totalCancelados = todosLosIntercambios.filter(
    (intercambio) => intercambio.estado === "cancelado"
  ).length;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const limpiarFormulario = () => {
    setFormData({
      usuario_receptor_id: "",
      lamina_ofrecida_id: "",
      lamina_solicitada_id: "",
    });
  };

  const handleCrearIntercambio = async (e) => {
    e.preventDefault();

    if (
      !formData.usuario_receptor_id ||
      !formData.lamina_ofrecida_id ||
      !formData.lamina_solicitada_id
    ) {
      alert("Debes completar usuario receptor, lámina ofrecida y lámina solicitada.");
      return;
    }

    if (formData.lamina_ofrecida_id === formData.lamina_solicitada_id) {
      alert("No puedes ofrecer y solicitar la misma lámina.");
      return;
    }

    try {
      setGuardando(true);

      await crearIntercambio({
        usuario_receptor_id: Number(formData.usuario_receptor_id),
        lamina_ofrecida_id: Number(formData.lamina_ofrecida_id),
        lamina_solicitada_id: Number(formData.lamina_solicitada_id),
      });

      limpiarFormulario();
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  const handleAceptar = async (id) => {
    try {
      await aceptarIntercambio(id);
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    }
  };

  const handleRechazar = async (id) => {
    try {
      await rechazarIntercambio(id);
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    }
  };

  const handleCancelar = async (id) => {
    try {
      await cancelarIntercambio(id);
      await cargarDatos();
    } catch (error) {
      console.error(error);
      alert(obtenerMensajeError(error));
    }
  };

  const obtenerNombreLamina = (lamina) => {
    if (!lamina) return "Lámina no disponible";

    return `#${lamina.numero} - ${lamina.nombre_jugador || lamina.nombre}`;
  };

  const obtenerEquipoLamina = (lamina) => {
    if (!lamina) return "";

    if (lamina.equipo?.nombre) {
      return lamina.equipo.nombre;
    }

    return lamina.equipo || "";
  };

  const obtenerFecha = (intercambio) => {
    const fecha =
      intercambio.fecha_creacion || intercambio.createdAt || intercambio.updatedAt;

    if (!fecha) return "Sin fecha";

    return new Date(fecha).toLocaleString();
  };

  const EstadoBadge = ({ estado }) => {
    const clases = {
      pendiente: "bg-yellow-100 text-yellow-700",
      aceptado: "bg-green-100 text-green-700",
      rechazado: "bg-red-100 text-red-700",
      cancelado: "bg-gray-100 text-gray-700",
    };

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          clases[estado] || "bg-gray-100 text-gray-700"
        }`}
      >
        {estado}
      </span>
    );
  };

  const IntercambioCard = ({ intercambio, tipo }) => {
    const esRecibido = tipo === "recibido";
    const esEnviado = tipo === "enviado";
    const pendiente = intercambio.estado === "pendiente";

    return (
      <article className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Intercambio #{intercambio.id}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {esRecibido ? "Enviado por" : "Enviado a"}:{" "}
              {esRecibido
                ? intercambio.usuario_ofertante?.nombre || "Usuario"
                : intercambio.usuario_receptor?.nombre || "Usuario"}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              {obtenerFecha(intercambio)}
            </p>
          </div>

          <EstadoBadge estado={intercambio.estado} />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-sm font-semibold text-green-700">
              Lámina ofrecida
            </p>

            <h4 className="mt-2 font-bold text-gray-900">
              {obtenerNombreLamina(intercambio.lamina_ofrecida)}
            </h4>

            <p className="mt-1 text-sm text-gray-600">
              {obtenerEquipoLamina(intercambio.lamina_ofrecida)}
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-sm font-semibold text-blue-700">
              Lámina solicitada
            </p>

            <h4 className="mt-2 font-bold text-gray-900">
              {obtenerNombreLamina(intercambio.lamina_solicitada)}
            </h4>

            <p className="mt-1 text-sm text-gray-600">
              {obtenerEquipoLamina(intercambio.lamina_solicitada)}
            </p>
          </div>
        </div>

        {pendiente && (
          <div className="mt-5 flex flex-wrap gap-2">
            {esRecibido && (
              <>
                <button
                  type="button"
                  onClick={() => handleAceptar(intercambio.id)}
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Aceptar
                </button>

                <button
                  type="button"
                  onClick={() => handleRechazar(intercambio.id)}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Rechazar
                </button>
              </>
            )}

            {esEnviado && (
              <button
                type="button"
                onClick={() => handleCancelar(intercambio.id)}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Cancelar
              </button>
            )}
          </div>
        )}
      </article>
    );
  };

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando intercambios...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando tus datos en el servidor.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">
          Error al cargar intercambios
        </h1>

        <p className="mt-2 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={cargarDatos}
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
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Intercambios
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Centro de intercambios
        </h1>

        <p className="mt-2 text-gray-500">
          Publica láminas repetidas, solicita las que te faltan y gestiona
          ofertas recibidas.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Pendientes</p>
          <h2 className="mt-2 text-3xl font-bold text-yellow-600">
            {totalPendientes}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Aceptados</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalAceptados}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Rechazados</p>
          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {totalRechazados}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Cancelados</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {totalCancelados}
          </h2>
        </article>
      </div>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">
          Publicar intercambio
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Para crear un intercambio debes indicar el ID del usuario receptor.
          El backend validará que tú tengas repetida la lámina ofrecida y que el
          receptor tenga repetida la lámina solicitada.
        </p>

        {laminasRepetidas.length === 0 && (
          <div className="mt-5 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
            No tienes láminas repetidas para ofrecer.
          </div>
        )}

        <form
          onSubmit={handleCrearIntercambio}
          className="mt-5 grid gap-4 md:grid-cols-3"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              ID usuario receptor
            </label>

            <select
              name="usuario_receptor_id"
              value={formData.usuario_receptor_id}
              onChange={handleChange}
              disabled={
              guardando ||
              !formData.lamina_ofrecida_id ||
              !formData.lamina_solicitada_id ||
              candidatos.length === 0
              }
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
              >
              <option value="">
              {candidatos.length === 0
              ? "No hay usuarios disponibles"
              : "Selecciona un usuario"}
              </option>

              {candidatos.map((usuario) => (
              <option key={usuario.id} value={usuario.id}>
              {usuario.nombre} - {usuario.correo}
              {usuario.necesita_lamina_ofrecida ? " · La necesita" : " · Ya la tiene"}
              </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Lámina que ofreces
            </label>

            <select
              name="lamina_ofrecida_id"
              value={formData.lamina_ofrecida_id}
              onChange={handleChange}
              disabled={guardando || laminasRepetidas.length === 0}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            >
              <option value="">Selecciona una repetida</option>

              {laminasRepetidas.map((lamina) => (
                <option key={lamina.id} value={lamina.id}>
                  #{lamina.numero} - {lamina.nombre} ({lamina.equipo}) · Rep:{" "}
                  {lamina.repetidas}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Lámina que solicitas
            </label>

            <select
              name="lamina_solicitada_id"
              value={formData.lamina_solicitada_id}
              onChange={handleChange}
              disabled={guardando}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600 disabled:bg-gray-100"
            >
              <option value="">Selecciona una faltante</option>

              {laminasFaltantes.map((lamina) => (
                <option key={lamina.id} value={lamina.id}>
                  #{lamina.numero} - {lamina.nombre} ({lamina.equipo})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={guardando || laminasRepetidas.length === 0}
              className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {guardando ? "Publicando..." : "Publicar intercambio"}
            </button>
          </div>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Solicitudes recibidas
          </h2>

          <p className="mt-1 text-gray-500">
            Intercambios que otros usuarios te proponen.
          </p>
        </div>

        {recibidos.length === 0 ? (
          <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              No tienes solicitudes recibidas
            </h3>

            <p className="mt-2 text-gray-500">
              Cuando otro usuario te proponga un intercambio aparecerá aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {recibidos.map((intercambio) => (
              <IntercambioCard
                key={intercambio.id}
                intercambio={intercambio}
                tipo="recibido"
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Mis ofertas enviadas
          </h2>

          <p className="mt-1 text-gray-500">
            Intercambios que tú has publicado.
          </p>
        </div>

        {enviados.length === 0 ? (
          <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              No has enviado intercambios
            </h3>

            <p className="mt-2 text-gray-500">
              Cuando publiques una oferta de intercambio aparecerá aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {enviados.map((intercambio) => (
              <IntercambioCard
                key={intercambio.id}
                intercambio={intercambio}
                tipo="enviado"
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

export default Intercambios;