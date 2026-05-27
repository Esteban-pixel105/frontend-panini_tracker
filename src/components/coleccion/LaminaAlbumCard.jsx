function LaminaAlbumCard({ item, onClick, seleccionada = false }) {
  const esFormatoBackend = Boolean(item?.lamina);

  const tiene = item?.tiene ?? false;

  const numero = esFormatoBackend ? item.lamina?.numero : item?.numero;

  const nombre = esFormatoBackend
    ? item.lamina?.nombre_jugador
    : item?.nombre;

  const tipoLamina = esFormatoBackend
    ? item.lamina?.tipo_lamina
    : item?.tipo;

  const nombreEquipo = esFormatoBackend
    ? item.lamina?.equipo?.nombre
    : item?.equipo;

  const repetidas = esFormatoBackend
    ? item?.cantidad_repetidas ?? 0
    : item?.repetidas ?? 0;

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

  const configEquipo = configuracionEquipos[nombreEquipo] || {
    siglas: nombreEquipo ? nombreEquipo.slice(0, 3).toUpperCase() : "SEL",
    color_principal: "#16a34a",
  };

  const siglas = esFormatoBackend
    ? item.lamina?.equipo?.siglas || configEquipo.siglas
    : configEquipo.siglas;

  const colorEquipo = esFormatoBackend
    ? item.lamina?.equipo?.color_principal || configEquipo.color_principal
    : configEquipo.color_principal;

  const colorActivo = colorEquipo;
  const colorInactivo = "#d1d5db";
  const colorTextoInactivo = "#6b7280";

  const colorFondo = tiene ? colorActivo : colorInactivo;
  const colorBorde = tiene ? colorActivo : "#9ca3af";
  const colorTexto = tiene ? colorActivo : colorTextoInactivo;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group w-full max-w-[120px] text-left transition hover:scale-[1.03] ${
        seleccionada ? "scale-[1.03]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-3xl border-[6px] p-2 shadow-md ${
          seleccionada ? "ring-4 ring-blue-300" : ""
        }`}
        style={{
          backgroundColor: colorFondo,
          borderColor: colorBorde,
        }}
      >
        {repetidas > 0 && (
          <div className="absolute right-[-2px] top-[-2px] z-10 rounded-full bg-yellow-400 px-2 py-1 text-[10px] font-bold text-white shadow">
            x{repetidas}
          </div>
        )}

        <div className="space-y-2">
          <div className="rounded-tr-3xl rounded-bl-3xl rounded-tl-2xl bg-white px-2 py-2 text-center">
            <p
              className="text-[10px] font-extrabold uppercase tracking-widest"
              style={{ color: colorTexto }}
            >
              {siglas}
            </p>

            <p
              className="mt-1 text-2xl font-extrabold leading-none"
              style={{ color: colorTexto }}
            >
              {numero}
            </p>
          </div>

          <div className="flex min-h-[58px] items-center justify-center rounded-br-3xl rounded-tr-3xl rounded-bl-2xl bg-white px-2 py-3 text-center">
            <p
              className="text-[10px] font-extrabold uppercase leading-tight tracking-wide"
              style={{ color: colorTexto }}
            >
              {nombre || "Sin nombre"}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-1 text-center text-[10px] text-gray-500">
        {tipoLamina}
      </p>
    </button>
  );
}

export default LaminaAlbumCard;