function EquipoCard({ equipo }) {
  return (
    <article className="rounded-xl border p-4 shadow-sm hover:shadow-md transition">
      <img
        src={equipo.bandera}
        alt={equipo.nombre}
        className="h-20 w-full object-contain"
      />

      <h3 className="mt-3 text-lg font-semibold">{equipo.nombre}</h3>
      <p className="text-sm text-gray-500">Grupo {equipo.grupo}</p>
    </article>
  );
}

export default EquipoCard;