function NotificacionItem({ notificacion, onMarcarLeida, onEliminar }) {
  const tipoClasses = {
    intercambio: "bg-blue-100 text-blue-700",
    coleccion: "bg-green-100 text-green-700",
    sistema: "bg-gray-100 text-gray-700",
    alerta: "bg-yellow-100 text-yellow-700",
  };

  const tipoTexto = {
    intercambio: "Intercambio",
    coleccion: "Colección",
    sistema: "Sistema",
    alerta: "Alerta",
  };

  const fecha = notificacion.fecha_creacion || notificacion.createdAt;

  return (
    <article
      className={`rounded-2xl border p-5 shadow-sm transition hover:shadow-md ${
        notificacion.leida ? "bg-white" : "bg-blue-50"
      }`}
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                tipoClasses[notificacion.tipo] || "bg-gray-100 text-gray-700"
              }`}
            >
              {tipoTexto[notificacion.tipo] || notificacion.tipo}
            </span>

            {!notificacion.leida && (
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                Nueva
              </span>
            )}
          </div>

          <p className="mt-4 text-gray-700">{notificacion.mensaje}</p>

          <p className="mt-3 text-sm text-gray-400">
            Fecha: {fecha ? new Date(fecha).toLocaleString() : "Sin fecha"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {!notificacion.leida && (
            <button
              type="button"
              onClick={() => onMarcarLeida(notificacion.id)}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Marcar leída
            </button>
          )}

          {onEliminar && (
            <button
              type="button"
              onClick={() => onEliminar(notificacion.id)}
              className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default NotificacionItem;