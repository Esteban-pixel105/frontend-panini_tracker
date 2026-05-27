import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl bg-blue-600 px-6 py-12 text-white shadow-sm">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">
            Mundial 2026
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Organiza tu álbum Panini con PaniniTracker
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            Registra tus láminas, revisa tu progreso, controla tus repetidas y
            encuentra oportunidades de intercambio con otros coleccionistas.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
                to="/mi-coleccion"
                className="rounded-lg bg-white px-5 py-3 font-medium text-blue-600 hover:bg-blue-50"
                >
                    Ver mi colección
            </Link>
            <Link
              to="/register"
              className="rounded-lg border border-white px-5 py-3 font-medium text-white hover:bg-blue-500"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Progreso visual
          </h2>
          <p className="mt-2 text-gray-500">
            Consulta el porcentaje completado de tu álbum por equipo y de forma
            general.
          </p>
        </article>

        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Control de repetidas
          </h2>
          <p className="mt-2 text-gray-500">
            Marca qué láminas tienes, cuáles te faltan y cuántas tienes
            repetidas.
          </p>
        </article>

        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Intercambios
          </h2>
          <p className="mt-2 text-gray-500">
            Publica tus repetidas y solicita las láminas que necesitas para
            completar tu colección.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Home;