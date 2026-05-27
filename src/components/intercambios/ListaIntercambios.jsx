import IntercambioCard from "./IntercambioCard";

function ListaIntercambios({
  titulo,
  descripcion,
  intercambios,
  usuarioActualId,
  onAceptar,
  onRechazar,
  onCancelar,
}) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">{titulo}</h2>

        {descripcion && <p className="mt-1 text-gray-500">{descripcion}</p>}
      </div>

      {intercambios.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            No hay intercambios
          </h3>

          <p className="mt-2 text-gray-500">
            Cuando existan intercambios en esta sección aparecerán aquí.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {intercambios.map((intercambio) => (
            <IntercambioCard
              key={intercambio.id}
              intercambio={intercambio}
              usuarioActualId={usuarioActualId}
              onAceptar={onAceptar}
              onRechazar={onRechazar}
              onCancelar={onCancelar}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaIntercambios;