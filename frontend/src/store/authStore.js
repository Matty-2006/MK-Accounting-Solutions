import { create } from "zustand";

// El JWT solo vive en memoria (no en localStorage); al recargar hay que iniciar sesión.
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
