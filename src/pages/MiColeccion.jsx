import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LaminaAlbumCard from "../components/coleccion/LaminaAlbumCard";
import {
  obtenerMiColeccion,
  actualizarLaminaColeccion,
} from "../api/coleccionApi";

function MiColeccion() {
  const navigate = useNavigate();
  const { equipoNombre } = useParams();

  const nombreEquipoRuta = equipoNombre
    ? decodeURIComponent(equipoNombre)
    : null;

  const [busquedaPais, setBusquedaPais] = useState("");
  const [busquedaLamina, setBusquedaLamina] = useState("");
  const [laminaSeleccionada, setLaminaSeleccionada] = useState(null);

  const [laminas, setLaminas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const configuracionEquipos = {
    Argentina: {
      siglas: "ARG",
      color_principal: "#60a5fa",
    },
    Brasil: {
      siglas: "BRA",
      color_principal: "#16a34a",
    },
    Colombia: {
      siglas: "COL",
      color_principal: "#facc15",
    },
    México: {
      siglas: "MEX",
      color_principal: "#16a34a",
    },
    Mexico: {
      siglas: "MEX",
      color_principal: "#16a34a",
    },
    Francia: {
      siglas: "FRA",
      color_principal: "#2563eb",
    },
    España: {
      siglas: "ESP",
      color_principal: "#ef4444",
    },
    Japón: {
      siglas: "JPN",
      color_principal: "#dc2626",
    },
    Marruecos: {
      siglas: "MAR",
      color_principal: "#b91c1c",
    },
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

    return "Ocurrió un error al cargar la colección.";
  };

  const obtenerConfigEquipo = (nombreEquipo, siglaBackend = null) => {
    const config = configuracionEquipos[nombreEquipo];

    if (config) {
      return config;
    }

    return {
      siglas:
        siglaBackend ||
        nombreEquipo?.slice(0, 3).toUpperCase() ||
        "SEL",
      color_principal: "#16a34a",
    };
  };

  const cargarColeccion = async () => {
    try {
      setCargando(true);
      setError("");

      const data = await obtenerMiColeccion();
      setLaminas(data);
    } catch (error) {
      console.error(error);
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarColeccion();
  }, []);

  const equipos = useMemo(() => {
    const equiposUnicos = [];

    laminas.forEach((lamina) => {
      const existe = equiposUnicos.some(
        (equipo) => equipo.nombre === lamina.equipo
      );

      if (!existe) {
        const config = obtenerConfigEquipo(lamina.equipo, lamina.sigla);

        equiposUnicos.push({
          nombre: lamina.equipo,
          grupo: lamina.grupo,
          bandera: lamina.bandera,
          siglas: config.siglas,
          color_principal: config.color_principal,
        });
      }
    });

    return equiposUnicos;
  }, [laminas]);

  const equipoActual = equipos.find(
    (equipo) => equipo.nombre === nombreEquipoRuta
  );

  const equiposFiltrados = equipos.filter((equipo) => {
    return equipo.nombre?.toLowerCase().includes(busquedaPais.toLowerCase());
  });

  const totalLaminas = laminas.length;
  const laminasObtenidas = laminas.filter((lamina) => lamina.tiene).length;
  const totalRepetidas = laminas.reduce(
    (total, lamina) => total + Number(lamina.repetidas || 0),
    0
  );

  const porcentajeGeneral =
    totalLaminas === 0
      ? 0
      : Math.round((laminasObtenidas / totalLaminas) * 100);

  const obtenerResumenEquipo = (nombreEquipo) => {
    const laminasEquipo = laminas.filter(
      (lamina) => lamina.equipo === nombreEquipo
    );

    const obtenidas = laminasEquipo.filter((lamina) => lamina.tiene).length;

    const porcentaje =
      laminasEquipo.length === 0
        ? 0
        : Math.round((obtenidas / laminasEquipo.length) * 100);

    return {
      total: laminasEquipo.length,
      obtenidas,
      porcentaje,
    };
  };

  const laminasDelEquipo = equipoActual
    ? laminas.filter((lamina) => lamina.equipo === equipoActual.nombre)
    : [];

  const laminasFiltradasDelEquipo = laminasDelEquipo.filter((lamina) => {
    return lamina.nombre?.toLowerCase().includes(busquedaLamina.toLowerCase());
  });

  const escudosDelEquipo = laminasFiltradasDelEquipo.filter(
    (lamina) => lamina.tipo === "Escudo"
  );

  const jugadoresDelEquipo = laminasFiltradasDelEquipo.filter(
    (lamina) => lamina.tipo === "Jugador"
  );

  const obtenidasEquipo = laminasDelEquipo.filter((lamina) => lamina.tiene)
    .length;

  const porcentajeEquipo =
    laminasDelEquipo.length === 0
      ? 0
      : Math.round((obtenidasEquipo / laminasDelEquipo.length) * 100);

  const limpiarBusquedaEquipos = () => {
    setBusquedaPais("");
  };

  const limpiarBusquedaLaminas = () => {
    setBusquedaLamina("");
  };

  const actualizarEstadoLocal = (laminaId, cambios) => {
    setLaminas((prevLaminas) =>
      prevLaminas.map((lamina) =>
        lamina.id === laminaId
          ? {
              ...lamina,
              ...cambios,
            }
          : lamina
      )
    );

    setLaminaSeleccionada((actual) =>
      actual?.id === laminaId
        ? {
            ...actual,
            ...cambios,
          }
        : actual
    );
  };

const actualizarLamina = async (laminaId, cambios) => {
  try {
    setGuardando(true);

    const respuesta = await actualizarLaminaColeccion(
      laminaId,
      cambios.tiene,
      cambios.repetidas
    );

    actualizarEstadoLocal(laminaId, {
      tiene: respuesta.tiene,
      repetidas: respuesta.repetidas,
    });
  } catch (error) {
    console.error("Error completo:", error);
    console.error("Respuesta backend:", error.response?.data);
    alert(obtenerMensajeError(error));
  } finally {
    setGuardando(false);
  }
};

  const marcarComoObtenida = (laminaId) => {
    const laminaActual = laminas.find((lamina) => lamina.id === laminaId);

    actualizarLamina(laminaId, {
      tiene: true,
      repetidas: laminaActual?.repetidas ?? 0,
    });
  };

  const marcarComoFaltante = (laminaId) => {
    actualizarLamina(laminaId, {
      tiene: false,
      repetidas: 0,
    });
  };

  const sumarRepetida = (laminaId) => {
    const laminaActual = laminas.find((lamina) => lamina.id === laminaId);

    if (!laminaActual) return;

    actualizarLamina(laminaId, {
      tiene: true,
      repetidas: Number(laminaActual.repetidas || 0) + 1,
    });
  };

  const restarRepetida = (laminaId) => {
    const laminaActual = laminas.find((lamina) => lamina.id === laminaId);

    if (!laminaActual) return;

    actualizarLamina(laminaId, {
      tiene: laminaActual.tiene,
      repetidas: Math.max(Number(laminaActual.repetidas || 0) - 1, 0),
    });
  };

  const prepararLaminaParaCard = (lamina) => {
    const config = obtenerConfigEquipo(lamina.equipo, lamina.sigla);

    return {
      ...lamina,
      lamina: {
        numero: lamina.numero,
        nombre_jugador: lamina.nombre,
        tipo_lamina: lamina.tipo,
        posicion: lamina.posicion,
        equipo: {
          nombre: lamina.equipo,
          siglas: config.siglas,
          color_principal: config.color_principal,
        },
      },
      cantidad_repetidas: lamina.repetidas,
    };
  };

  if (cargando) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Cargando colección...
        </h1>

        <p className="mt-2 text-gray-500">
          Estamos consultando tus láminas en el servidor.
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">
          Error al cargar colección
        </h1>

        <p className="mt-2 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={cargarColeccion}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Reintentar
        </button>
      </section>
    );
  }

  if (nombreEquipoRuta && !equipoActual) {
    return (
      <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Selección no encontrada
        </h1>

        <p className="mt-2 text-gray-500">
          La selección que intentas consultar no existe en tu colección.
        </p>

        <button
          type="button"
          onClick={() => navigate("/mi-coleccion")}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Volver a selecciones
        </button>
      </section>
    );
  }

  if (equipoActual) {
    return (
      <section className="space-y-8">
        <button
          type="button"
          onClick={() => {
            setLaminaSeleccionada(null);
            navigate("/mi-coleccion");
          }}
          className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          ← Volver a selecciones
        </button>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div
                className="text-4xl font-black"
                style={{ color: equipoActual.color_principal }}
              >
                {equipoActual.siglas}
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Mi colección
                </p>

                <h1 className="mt-1 text-3xl font-bold text-gray-900">
                  {equipoActual.nombre}
                </h1>

                <p className="mt-1 text-gray-500">
                  Grupo {equipoActual.grupo} · {obtenidasEquipo}/
                  {laminasDelEquipo.length} láminas obtenidas
                </p>
              </div>
            </div>

            <p
              className="text-4xl font-bold"
              style={{ color: equipoActual.color_principal }}
            >
              {porcentajeEquipo}%
            </p>
          </div>

          <div className="mt-5 h-4 w-full rounded-full bg-gray-200">
            <div
              className="h-4 rounded-full transition-all"
              style={{
                width: `${porcentajeEquipo}%`,
                backgroundColor: equipoActual.color_principal,
              }}
            />
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Filtrar láminas
              </h2>

              <p className="text-sm text-gray-500">
                Busca jugadores o escudos de {equipoActual.nombre}.
              </p>
            </div>

            <button
              type="button"
              onClick={limpiarBusquedaLaminas}
              className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
            >
              Limpiar búsqueda
            </button>
          </div>

          <div className="mt-5">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Buscar jugador o escudo
            </label>

            <input
              type="text"
              value={busquedaLamina}
              onChange={(e) => setBusquedaLamina(e.target.value)}
              placeholder="Ej: Messi, escudo..."
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">Escudos</h2>

          <p className="mt-1 text-gray-500">
            {escudosDelEquipo.length} resultado(s).
          </p>
        </div>

        {escudosDelEquipo.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {escudosDelEquipo.map((lamina) => {
              const itemCard = prepararLaminaParaCard(lamina);

              return (
                <LaminaAlbumCard
                  key={lamina.id}
                  item={itemCard}
                  seleccionada={laminaSeleccionada?.id === lamina.id}
                  onClick={() => setLaminaSeleccionada(lamina)}
                />
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border bg-white p-6 text-center text-gray-500 shadow-sm">
            No hay escudos que coincidan con la búsqueda.
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold text-gray-900">Jugadores</h2>

          <p className="mt-1 text-gray-500">
            {jugadoresDelEquipo.length} resultado(s).
          </p>
        </div>

        {jugadoresDelEquipo.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {jugadoresDelEquipo.map((lamina) => {
              const itemCard = prepararLaminaParaCard(lamina);

              return (
                <LaminaAlbumCard
                  key={lamina.id}
                  item={itemCard}
                  seleccionada={laminaSeleccionada?.id === lamina.id}
                  onClick={() => setLaminaSeleccionada(lamina)}
                />
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border bg-white p-6 text-center text-gray-500 shadow-sm">
            No hay jugadores que coincidan con la búsqueda.
          </div>
        )}

        {laminaSeleccionada && (
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Lámina seleccionada
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  #{laminaSeleccionada.numero} {laminaSeleccionada.nombre}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {laminaSeleccionada.equipo} · {laminaSeleccionada.tipo} ·{" "}
                  {laminaSeleccionada.posicion}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLaminaSeleccionada(null)}
                className="w-fit rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
              >
                Cerrar
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Estado actual</p>

                <p
                  className={`mt-1 text-lg font-bold ${
                    laminaSeleccionada.tiene
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {laminaSeleccionada.tiene ? "La tienes" : "Te falta"}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Repetidas</p>

                <p className="mt-1 text-lg font-bold text-gray-900">
                  {laminaSeleccionada.repetidas}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {!laminaSeleccionada.tiene ? (
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => marcarComoObtenida(laminaSeleccionada.id)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
                >
                  {guardando ? "Guardando..." : "Marcar como obtenida"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => marcarComoFaltante(laminaSeleccionada.id)}
                  className="rounded-lg bg-gray-700 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  {guardando ? "Guardando..." : "Marcar como faltante"}
                </button>
              )}

              <button
                type="button"
                disabled={guardando}
                onClick={() => sumarRepetida(laminaSeleccionada.id)}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-300"
              >
                + Repetida
              </button>

              <button
                type="button"
                disabled={guardando}
                onClick={() => restarRepetida(laminaSeleccionada.id)}
                className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200 disabled:cursor-not-allowed disabled:bg-red-50"
              >
                - Repetida
              </button>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Mi colección
        </p>

        <h1 className="mt-1 text-3xl font-bold text-gray-900">
          Selecciona una selección
        </h1>

        <p className="mt-2 text-gray-500">
          Busca una selección por nombre. Luego entra para ver sus escudos y
          jugadores.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Láminas obtenidas</p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {laminasObtenidas}/{totalLaminas}
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Progreso total</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {porcentajeGeneral}%
          </h2>
        </article>

        <article className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            Total de repetidas
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {totalRepetidas}
          </h2>
        </article>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Progreso general del álbum
            </h2>

            <p className="text-gray-500">
              Has conseguido {laminasObtenidas} de {totalLaminas} láminas.
            </p>
          </div>

          <p className="text-3xl font-bold text-blue-600">
            {porcentajeGeneral}%
          </p>
        </div>

        <div className="mt-4 h-4 w-full rounded-full bg-gray-200">
          <div
            className="h-4 rounded-full bg-blue-600 transition-all"
            style={{ width: `${porcentajeGeneral}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Buscar selección
            </h2>

            <p className="text-sm text-gray-500">
              Escribe el nombre del país que quieres consultar.
            </p>
          </div>

          <button
            type="button"
            onClick={limpiarBusquedaEquipos}
            className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
          >
            Limpiar búsqueda
          </button>
        </div>

        <div className="mt-5">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Buscar país
          </label>

          <input
            type="text"
            value={busquedaPais}
            onChange={(e) => setBusquedaPais(e.target.value)}
            placeholder="Ej: Colombia, Brasil, Francia..."
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
          />
        </div>
      </div>

      {laminas.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            No hay láminas en tu colección
          </h2>

          <p className="mt-2 text-gray-500">
            El backend no devolvió registros de colección. Asegúrate de que el
            usuario tenga láminas inicializadas o que el endpoint devuelva el
            álbum completo con estado faltante.
          </p>
        </div>
      ) : (
        <>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Selecciones</h2>

            <p className="mt-1 text-gray-500">
              Mostrando {equiposFiltrados.length} selección(es).
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {equiposFiltrados.map((equipo) => {
              const resumen = obtenerResumenEquipo(equipo.nombre);

              return (
                <Link
                  key={equipo.nombre}
                  to={`/mi-coleccion/${encodeURIComponent(equipo.nombre)}`}
                  className="rounded-2xl border bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-5xl">{equipo.bandera}</span>

                    <span
                      className="rounded-full px-3 py-1 text-sm font-semibold text-white"
                      style={{ backgroundColor: equipo.color_principal }}
                    >
                      {equipo.siglas}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {equipo.nombre}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Grupo {equipo.grupo}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {resumen.obtenidas}/{resumen.total} láminas obtenidas
                  </p>

                  <div className="mt-4 h-3 w-full rounded-full bg-gray-200">
                    <div
                      className="h-3 rounded-full"
                      style={{
                        width: `${resumen.porcentaje}%`,
                        backgroundColor: equipo.color_principal,
                      }}
                    />
                  </div>

                  <p
                    className="mt-2 text-sm font-semibold"
                    style={{ color: equipo.color_principal }}
                  >
                    {resumen.porcentaje}% completado
                  </p>
                </Link>
              );
            })}
          </div>

          {equiposFiltrados.length === 0 && (
            <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                No se encontraron selecciones
              </h2>

              <p className="mt-2 text-gray-500">
                Intenta cambiar el nombre del país.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default MiColeccion;