import api from "./axiosConfig";

export const obtenerNotificaciones = async () => {
  const response = await api.get("/notificaciones");
  return response.data.notificaciones;
};

export const marcarNotificacionLeida = async (id) => {
  const response = await api.put(`/notificaciones/${id}/leida`);
  return response.data.notificacion;
};