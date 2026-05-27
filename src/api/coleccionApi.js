import api from "./axiosConfig";

export const obtenerMiColeccion = async () => {
  const response = await api.get("/coleccion");
  return response.data.laminas;
};

export const actualizarLaminaColeccion = async (laminaId, tiene, repetidas) => {
  const response = await api.put(`/coleccion/${laminaId}`, {
    tiene: Boolean(tiene),
    cantidad_repetidas: Number(repetidas) || 0,
  });

  return response.data.lamina;
};

export const obtenerProgreso = async () => {
  const response = await api.get("/coleccion/progreso");
  return response.data.progreso;
};

export const obtenerProgresoPorEquipo = async () => {
  const response = await api.get("/coleccion/progreso/equipos");
  return response.data.progreso_por_equipo;
};