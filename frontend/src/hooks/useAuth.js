import useAuthStore from "../store/authStore";
import { cerrarSesionServidor, iniciarSesion } from "../services/authService";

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

  const logout = async () => {
    try {
      await cerrarSesionServidor();
    } catch {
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
