function LaminaCard({ lamina, mostrarEquipo = true }) {
  return (
    <article className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          #{lamina.numero}
        </span>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
          {lamina.tipo}
        </span>
      </div>

      <div className="mt-5 flex h-32 items-center justify-center rounded-xl bg-gray-100">
        {lamina.imagen ? (
          <img
            src={lamina.imagen}
            alt={lamina.nombre}
            className="h-full w-full rounded-xl object-cover"
          />
        ) : (
          <span className="text-5xl">🃏</span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">
        {lamina.nombre}
      </h3>

      {mostrarEquipo && (
        <p className="mt-1 text-sm text-gray-500">
          Equipo: {lamina.equipo}
        </p>
      )}

      <p className="mt-1 text-sm text-gray-500">
        Posición: {lamina.posicion}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            lamina.estado === "Activa"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {lamina.estado || "Activa"}
        </span>

        <span className="text-xs text-gray-400">
          ID: {lamina.id}
        </span>
      </div>
    </article>
  );
}

export default LaminaCard;