import api from "./axiosConfig";

export const obtenerEquipos = async () => {
  const response = await api.get("/equipos");
  return response.data.equipos;
};

export const crearEquipo = async (datos) => {
  const response = await api.post("/equipos", datos);
  return response.data.equipo;
};

export const actualizarEquipo = async (id, datos) => {
  const response = await api.put(`/equipos/${id}`, datos);
  return response.data.equipo;
};

export const desactivarEquipo = async (id) => {
  const response = await api.delete(`/equipos/${id}`);
  return response.data;
};