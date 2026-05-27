function FiltrosCatalogo({
  busqueda,
  setBusqueda,
  equipo,
  setEquipo,
  posicion,
  setPosicion,
  tipo,
  setTipo,
  equipos = [],
}) {
  const limpiarFiltros = () => {
    setBusqueda("");
    setEquipo("");
    setPosicion("");
    setTipo("");
  };

  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Filtros del catálogo
          </h2>

          <p className="text-sm text-gray-500">
            Busca láminas por nombre, equipo, posición o tipo.
          </p>
        </div>

        <button
          type="button"
          onClick={limpiarFiltros}
          className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
        >
          Limpiar filtros
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Buscar lámina
          </label>

          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Ej: Messi"
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Equipo
          </label>

          <select
            value={equipo}
            onChange={(e) => setEquipo(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
          >
            <option value="">Todos los equipos</option>

            {equipos.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Posición
          </label>

          <select
            value={posicion}
            onChange={(e) => setPosicion(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
          >
            <option value="">Todas las posiciones</option>
            <option value="Arquero">Arquero</option>
            <option value="Defensa">Defensa</option>
            <option value="Mediocampista">Mediocampista</option>
            <option value="Delantero">Delantero</option>
            <option value="Especial">Especial</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Tipo de lámina
          </label>

          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
          >
            <option value="">Todos los tipos</option>
            <option value="Jugador">Jugador</option>
            <option value="Escudo">Escudo</option>
            <option value="Especial">Especial</option>
            <option value="Equipo">Equipo</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default FiltrosCatalogo;