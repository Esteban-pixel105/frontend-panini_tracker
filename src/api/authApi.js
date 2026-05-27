import api from "./axiosConfig";

export const registrarUsuario = async (datosUsuario) => {
  const response = await api.post("/auth/register", datosUsuario);
  return response.data;
};

export const iniciarSesion = async (credenciales) => {
  const response = await api.post("/auth/login", credenciales);
  return response.data;
};