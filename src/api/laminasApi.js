import api from "./axiosConfig";

export const obtenerLaminas = async () => {
  const response = await api.get("/laminas");
  return response.data.laminas;
};

export const crearLamina = async (datos) => {
  const response = await api.post("/laminas", datos);
  return response.data.lamina;
};

export const actualizarLamina = async (id, datos) => {
  const response = await api.put(`/laminas/${id}`, datos);
  return response.data.lamina;
};

export const desactivarLamina = async (id) => {
  const response = await api.delete(`/laminas/${id}`);
  return response.data;
};