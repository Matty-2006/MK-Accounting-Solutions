import { create } from "zustand";

// Store global de autenticación.
// El JWT se guarda SOLO en memoria (no en localStorage):
// al recargar el navegador hay que iniciar sesión nuevamente.
const useAuthStore = create((set) => ({
  usuario: null,
  token: null,

  establecerSesion: (usuario, token) => {
    set({ usuario, token });
  },

  cerrarSesion: () => {
    set({
      usuario: null,
      token: null
    });
  }
}));

export default useAuthStore;
