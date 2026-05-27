import NotificacionItem from "./NotificacionItem";

function ListaNotificaciones({
  notificaciones,
  onMarcarLeida,
  onEliminar,
}) {
  if (notificaciones.length === 0) {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">
          No hay notificaciones
        </h2>

        <p className="mt-2 text-gray-500">
          Cuando recibas alertas del sistema aparecerán aquí.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      {notificaciones.map((notificacion) => (
        <NotificacionItem
          key={notificacion.id}
          notificacion={notificacion}
          onMarcarLeida={onMarcarLeida}
          onEliminar={onEliminar}
        />
      ))}
    </section>
  );
}

export default ListaNotificaciones;