import api from "./axiosConfig";

export const obtenerUsuarios = async () => {
  const response = await api.get("/usuarios");
  return response.data.usuarios;
};