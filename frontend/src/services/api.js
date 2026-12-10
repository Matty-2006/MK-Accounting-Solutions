import axios from "axios";
import useAuthStore from "../store/authStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api"
});

// Interceptor de solicitudes: agrega el JWT a las rutas privadas
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  const esRutaPublica =
    config.url === "/auth/login" ||
    config.url === "/auth/register" ||
    config.url?.startsWith("/auth/confirm/");

  if (token && !esRutaPublica) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Interceptor de respuestas: si el backend rechaza el JWT, se cierra la sesión
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const tokenActual = useAuthStore.getState().token;
    const autorizacion = error.config?.headers?.Authorization;

    if (
      error.response?.status === 401 &&
      tokenActual &&
      autorizacion === `Bearer ${tokenActual}`
    ) {
      useAuthStore.getState().cerrarSesion();
    }

    return Promise.reject(error);
  }
);

export const mensajeDeError = (error) =>
  error.response?.data?.mensaje || "No se pudo conectar con el servidor. Intenta nuevamente.";

export default api;
