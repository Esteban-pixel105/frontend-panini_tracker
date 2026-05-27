import { useState } from "react";

function FormIntercambio({
  laminasRepetidas = [],
  laminasFaltantes = [],
  onCrearIntercambio,
}) {
  const [formData, setFormData] = useState({
    lamina_ofrecida_id: "",
    lamina_solicitada_id: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.lamina_ofrecida_id || !formData.lamina_solicitada_id) {
      alert("Debes seleccionar la lámina que ofreces y la que solicitas.");
      return;
    }

    if (formData.lamina_ofrecida_id === formData.lamina_solicitada_id) {
      alert("No puedes ofrecer y solicitar la misma lámina.");
      return;
    }

    onCrearIntercambio({
      lamina_ofrecida_id: Number(formData.lamina_ofrecida_id),
      lamina_solicitada_id: Number(formData.lamina_solicitada_id),
    });

    setFormData({
      lamina_ofrecida_id: "",
      lamina_solicitada_id: "",
    });
  };

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Publicar intercambio
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Selecciona una lámina repetida que quieras ofrecer y una lámina que te
          falte.
        </p>
      </div>

      {laminasRepetidas.length === 0 ? (
        <div className="mt-5 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
          No tienes láminas repetidas disponibles para ofrecer.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Lámina que ofreces
            </label>

            <select
              name="lamina_ofrecida_id"
              value={formData.lamina_ofrecida_id}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
            >
              <option value="">Selecciona una repetida</option>

              {laminasRepetidas.map((item) => (
                <option key={item.id} value={item.lamina.id}>
                  #{item.lamina.numero} - {item.lamina.nombre_jugador} (
                  {item.lamina.equipo.nombre}) - Repetidas:{" "}
                  {item.cantidad_repetidas}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Lámina que solicitas
            </label>

            <select
              name="lamina_solicitada_id"
              value={formData.lamina_solicitada_id}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-600"
            >
              <option value="">Selecciona una faltante</option>

              {laminasFaltantes.map((item) => (
                <option key={item.id} value={item.lamina.id}>
                  #{item.lamina.numero} - {item.lamina.nombre_jugador} (
                  {item.lamina.equipo.nombre})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            >
              Publicar intercambio
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default FormIntercambio;