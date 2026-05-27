import api from "./axiosConfig";

export const obtenerTodosIntercambios = async () => {
  const response = await api.get("/intercambios");
  return response.data.intercambios;
};

export const obtenerIntercambiosEnviados = async () => {
  const response = await api.get("/intercambios/enviados");
  return response.data.intercambios;
};

export const obtenerIntercambiosRecibidos = async () => {
  const response = await api.get("/intercambios/recibidos");
  return response.data.intercambios;
};

export const crearIntercambio = async (datos) => {
  const response = await api.post("/intercambios", datos);
  return response.data.intercambio;
};

export const aceptarIntercambio = async (id) => {
  const response = await api.put(`/intercambios/${id}/aceptar`);
  return response.data.intercambio;
};

export const rechazarIntercambio = async (id) => {
  const response = await api.put(`/intercambios/${id}/rechazar`);
  return response.data.intercambio;
};

export const cancelarIntercambio = async (id) => {
  const response = await api.put(`/intercambios/${id}/cancelar`);
  return response.data.intercambio;
};

export const buscarCandidatosIntercambio = async (
  laminaOfrecidaId,
  laminaSolicitadaId
) => {
  const response = await api.get("/intercambios/candidatos", {
    params: {
      lamina_ofrecida_id: laminaOfrecidaId,
      lamina_solicitada_id: laminaSolicitadaId,
    },
  });

  return response.data.candidatos;
};