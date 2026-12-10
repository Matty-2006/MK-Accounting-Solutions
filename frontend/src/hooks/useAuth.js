import useAuthStore from "../store/authStore";
import { cerrarSesionServidor, iniciarSesion } from "../services/authService";

// Custom Hook: une el store de Zustand con las peticiones de autenticación
const useAuth = () => {
  const usuario = useAuthStore((state) => state.usuario);
  const token = useAuthStore((state) => state.token);
  const establecerSesion = useAuthStore((state) => state.establecerSesion);
  const cerrarSesion = useAuthStore((state) => state.cerrarSesion);

  const login = async (correo, password) => {
    const respuesta = await iniciarSesion({ correo, password });
    establecerSesion(respuesta.usuario, respuesta.token);
    return respuesta;
  };

  // Invalida el JWT en el backend y luego limpia la sesión local
  const logout = async () => {
    try {
      await cerrarSesionServidor();
    } catch {
      // Aunque falle la red, la sesión local se elimina igual
    }
    cerrarSesion();
  };

  return {
    usuario,
    token,
    autenticado: Boolean(token),
    login,
    logout
  };
};

export default useAuth;
