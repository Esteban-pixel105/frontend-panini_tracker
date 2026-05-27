import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
        <p className="text-6xl font-bold text-blue-600">404</p>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Página no encontrada
        </h1>

        <p className="mt-2 text-gray-500">
          La página que estás buscando no existe o fue movida.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}

export default NotFound;