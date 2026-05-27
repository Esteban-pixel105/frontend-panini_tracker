function IntercambioCard({
  intercambio,
  usuarioActualId,
  onAceptar,
  onRechazar,
  onCancelar,
}) {
  const esOfertante = intercambio.usuario_ofertante_id === usuarioActualId;
  const esReceptor = intercambio.usuario_receptor_id === usuarioActualId;

  const estadoClasses = {
    pendiente: "bg-yellow-100 text-yellow-700",
    aceptado: "bg-green-100 text-green-700",
    rechazado: "bg-red-100 text-red-700",
    cancelado: "bg-gray-100 text-gray-700",
  };

  const puedeAceptarORechazar = intercambio.estado === "pendiente" && esReceptor;
  const puedeCancelar = intercambio.estado === "pendiente" && esOfertante;

  return (
    <article className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Intercambio #{intercambio.id}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Ofertante: {intercambio.usuarioOfertante.nombre}
          </p>

          <p className="text-sm text-gray-500">
            Receptor: {intercambio.usuarioReceptor.nombre}
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${
            estadoClasses[intercambio.estado] || "bg-gray-100 text-gray-700"
          }`}
        >
          {intercambio.estado}
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-green-50 p-4">
          <p className="text-sm font-semibold text-green-700">
            Lámina ofrecida
          </p>

          <h4 className="mt-2 font-bold text-gray-900">
            #{intercambio.laminaOfrecida.numero} -{" "}
            {intercambio.laminaOfrecida.nombre_jugador}
          </h4>

          <p className="mt-1 text-sm text-gray-600">
            {intercambio.laminaOfrecida.equipo.nombre} ·{" "}
            {intercambio.laminaOfrecida.tipo_lamina}
          </p>
        </div>

        <div className="rounded-xl bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-700">
            Lámina solicitada
          </p>

          <h4 className="mt-2 font-bold text-gray-900">
            #{intercambio.laminaSolicitada.numero} -{" "}
            {intercambio.laminaSolicitada.nombre_jugador}
          </h4>

          <p className="mt-1 text-sm text-gray-600">
            {intercambio.laminaSolicitada.equipo.nombre} ·{" "}
            {intercambio.laminaSolicitada.tipo_lamina}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-400">
        Fecha de creación: {intercambio.fecha_creacion}
      </p>

      {(puedeAceptarORechazar || puedeCancelar) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {puedeAceptarORechazar && (
            <>
              <button
                type="button"
                onClick={() => onAceptar(intercambio.id)}
                className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                Aceptar
              </button>

              <button
                type="button"
                onClick={() => onRechazar(intercambio.id)}
                className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Rechazar
              </button>
            </>
          )}

          {puedeCancelar && (
            <button
              type="button"
              onClick={() => onCancelar(intercambio.id)}
              className="rounded-lg bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-300"
            >
              Cancelar
            </button>
          )}
        </div>
      )}

      {intercambio.estado !== "pendiente" && (
        <p className="mt-5 text-sm text-gray-500">
          Este intercambio ya fue gestionado.
        </p>
      )}
    </article>
  );
}

export default IntercambioCard;