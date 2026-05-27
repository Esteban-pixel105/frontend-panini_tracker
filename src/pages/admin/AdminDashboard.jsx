import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerEquipos } from "../../api/equiposApi";
import { obtenerLaminas } from "../../api/laminasApi";
import { obtenerUsuarios } from "../../api/usuariosApi";
import { obtenerTodosIntercambios } from "../../api/intercambiosApi";

function AdminDashboard() {
  const [equipos, setEquipos] = useState([]);
  const [laminas, setLaminas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [intercambios, setIntercambios] = useState([]);

  const [cargando, setCargando] = useState(true);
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

    return "Ocurrió un error al cargar el panel de administración.";
  };

  const cargarDashboard = async () => {
    try {
      setCargando(true);
      setError("");

      const [
        equiposData,
        laminasData,
        usuariosData,
        intercambiosData,
      ] = await Promise.all([
        obtenerEquipos(),
        obtenerLaminas(),
        obtenerUsuarios(),
        obtenerTodosIntercambios(),
      ]);

      setEquipos(equiposData || []);
      setLaminas(laminasData || []);
      setUsuarios(usuariosData || []);
      setIntercambios(intercambiosData || []);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDashboard();
  }, []);

  const intercambiosPendientes = useMemo(() => {
    return intercambios.filter(
      (intercambio) => intercambio.estado === "pendiente"
    ).length;
  }, [intercambios]);

  const usuariosColeccionistas = useMemo(() => {
    return usuarios.filter((usuario) => usuario.rol === "coleccionista").length;
  }, [usuarios]);

  const usuariosAdmin = useMemo(() => {
    return usuarios.filter((usuario) => usuario.rol === "admin").length;
  }, [usuarios]);

  const stats = [
    {
      title: "Equipos registrados",
      value: equipos.length,
      description: "Selecciones activas en el catálogo",
    },
    {
      title: "Láminas registradas",
      value: laminas.length,
      description: "Jugadores, escudos y láminas activas",
    },
    {
      title: "Usuarios",
      value: usuarios.length,
      description: `${usuariosColeccionistas} coleccionistas · ${usuariosAdmin} admin`,
    },
    {
      title: "Intercambios pendientes",
      value: intercambiosPendientes,
      description: "Solicitudes pendientes de respuesta",
    },
  ];

  const adminActions = [
    {
      title: "Gestionar equipos",
      description:
        "Crear, editar o desactivar selecciones del catálogo oficial.",
      path: "/admin/equipos",
      buttonText: "Ir a equipos",
    },
    {
      title: "Gestionar láminas",
      description:
        "Administrar jugadores, números de lámina, posición, equipo y tipo.",
      path: "/admin/laminas",
      buttonText: "Ir a láminas",
    },
    {
      title: "Ver usuarios",
      description:
        "Consultar usuarios registrados, roles y estado de cada cuenta.",
      path: "/admin/usuarios",
      buttonText: "Ir a usuarios",
    },
    {
      title: "Ver intercambios",
      description:
        "Revisar solicitudes de canje registradas dentro del sistema.",
      path: "/intercambios",
      buttonText: "Ver intercambios",
    },
  ];

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando panel de administración...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando equipos, láminas, usuarios e intercambios.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">
          Error al cargar el panel
        </h1>

        <p className="mt-2 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={cargarDashboard}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Reintentar
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-blue-100">
          Panel de administración
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Administración de PaniniTracker
        </h1>

        <p className="mt-3 max-w-3xl text-blue-100">
          Desde este panel puedes revisar el estado general del sistema,
          gestionar equipos, administrar láminas y consultar usuarios
          registrados.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">{item.title}</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {item.value}
            </h2>

            <p className="mt-2 text-sm text-gray-500">{item.description}</p>
          </article>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Acciones administrativas
        </h2>

        <p className="mt-1 text-gray-500">
          Selecciona una opción para empezar a administrar el sistema.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {adminActions.map((action) => (
            <article
              key={action.title}
              className="flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {action.description}
                </p>
              </div>

              <Link
                to={action.path}
                className="mt-5 inline-flex justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                {action.buttonText}
              </Link>
            </article>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Resumen de intercambios
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-yellow-50 p-4">
              <p className="text-sm font-medium text-yellow-700">
                Pendientes
              </p>
              <p className="mt-1 text-2xl font-bold text-yellow-700">
                {
                  intercambios.filter(
                    (intercambio) => intercambio.estado === "pendiente"
                  ).length
                }
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-4">
              <p className="text-sm font-medium text-green-700">
                Aceptados
              </p>
              <p className="mt-1 text-2xl font-bold text-green-700">
                {
                  intercambios.filter(
                    (intercambio) => intercambio.estado === "aceptado"
                  ).length
                }
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-4">
              <p className="text-sm font-medium text-red-700">
                Rechazados
              </p>
              <p className="mt-1 text-2xl font-bold text-red-700">
                {
                  intercambios.filter(
                    (intercambio) => intercambio.estado === "rechazado"
                  ).length
                }
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-700">
                Cancelados
              </p>
              <p className="mt-1 text-2xl font-bold text-gray-700">
                {
                  intercambios.filter(
                    (intercambio) => intercambio.estado === "cancelado"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Flujo recomendado para el administrador
          </h2>

          <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-600">
            <li>Registrar primero los equipos participantes.</li>
            <li>Crear las láminas asociadas a cada equipo.</li>
            <li>Verificar que las láminas aparezcan en la colección.</li>
            <li>Revisar usuarios e intercambios cuando el sistema esté en uso.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;