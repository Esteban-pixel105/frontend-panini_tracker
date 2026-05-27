import { useEffect, useMemo, useState } from "react";
import ListaNotificaciones from "../components/notificaciones/ListaNotificaciones";
import {
  obtenerNotificaciones,
  marcarNotificacionLeida,
} from "../api/notificacionesApi";

function Notificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarNotificaciones = async () => {
    try {
      setCargando(true);
      setError("");

      const data = await obtenerNotificaciones();
      setNotificaciones(data);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        setError("Tu sesión expiró o no estás autenticado. Inicia sesión nuevamente.");
      } else if (error.response?.data?.mensaje) {
        setError(error.response.data.mensaje);
      } else {
        setError("No se pudieron cargar las notificaciones.");
      }
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarNotificaciones();
  }, []);

  const totalNotificaciones = notificaciones.length;

  const totalNoLeidas = useMemo(() => {
    return notificaciones.filter((notificacion) => !notificacion.leida).length;
  }, [notificaciones]);

  const totalLeidas = useMemo(() => {
    return notificaciones.filter((notificacion) => notificacion.leida).length;
  }, [notificaciones]);

  const totalIntercambios = useMemo(() => {
    return notificaciones.filter(
      (notificacion) => notificacion.tipo === "intercambio"
    ).length;
  }, [notificaciones]);

  const marcarComoLeida = async (id) => {
    try {
      const notificacionActualizada = await marcarNotificacionLeida(id);

      setNotificaciones((prevNotificaciones) =>
        prevNotificaciones.map((notificacion) =>
          notificacion.id === id ? notificacionActualizada : notificacion
        )
      );
    } catch (error) {
      console.error(error);

      if (error.response?.data?.mensaje) {
        alert(error.response.data.mensaje);
      } else {
        alert("No se pudo marcar la notificación como leída.");
      }
    }
  };

  const marcarTodasComoLeidas = async () => {
    try {
      const noLeidas = notificaciones.filter(
        (notificacion) => !notificacion.leida
      );

      const actualizadas = await Promise.all(
        noLeidas.map((notificacion) =>
          marcarNotificacionLeida(notificacion.id)
        )
      );

      setNotificaciones((prevNotificaciones) =>
        prevNotificaciones.map((notificacion) => {
          const actualizada = actualizadas.find(
            (item) => item.id === notificacion.id
          );

          return actualizada || notificacion;
        })
      );
    } catch (error) {
      console.error(error);

      if (error.response?.data?.mensaje) {
        alert(error.response.data.mensaje);
      } else {
        alert("No se pudieron marcar todas las notificaciones como leídas.");
      }
    }
  };

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando notificaciones...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando tus alertas en el servidor.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">
          Error al cargar notificaciones
        </h1>

        <p className="mt-2 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={cargarNotificaciones}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Reintentar
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Notificaciones
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            Centro de notificaciones
          </h1>

          <p className="mt-2 text-gray-500">
            Revisa las alertas relacionadas con tus intercambios, colección y
            mensajes del sistema.
          </p>
        </div>

        <button
          type="button"
          onClick={marcarTodasComoLeidas}
          disabled={totalNoLeidas === 0}
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          Marcar todas como leídas
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total</p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {totalNotificaciones}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">No leídas</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {totalNoLeidas}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Leídas</p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalLeidas}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Intercambios</p>

          <h2 className="mt-2 text-3xl font-bold text-yellow-600">
            {totalIntercambios}
          </h2>
        </article>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Mis notificaciones
        </h2>

        <p className="mt-1 text-gray-500">
          Tienes {totalNoLeidas} notificación(es) sin leer.
        </p>
      </div>

      <ListaNotificaciones
        notificaciones={notificaciones}
        onMarcarLeida={marcarComoLeida}
        onEliminar={null}
      />
    </section>
  );
}

export default Notificaciones;