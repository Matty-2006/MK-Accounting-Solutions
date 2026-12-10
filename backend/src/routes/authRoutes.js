import express from "express";
import {
  registrarUsuario,
  confirmarCuenta,
  iniciarSesion,
  cerrarSesion,
  obtenerPerfil
} from "../controllers/authController.js";
import verificarToken from "../middlewares/authMiddleware.js";
import { validarRegistro, validarLogin } from "../middlewares/validacionMiddleware.js";
import { limitarLogin, limitarRegistro } from "../middlewares/limiteIntentosMiddleware.js";

const router = express.Router();

// Rutas públicas
router.post("/register", limitarRegistro, validarRegistro, registrarUsuario);
router.post("/confirm/:token", confirmarCuenta);
router.post("/login", limitarLogin, validarLogin, iniciarSesion);

// Rutas protegidas (requieren JWT)
router.post("/logout", verificarToken, cerrarSesion);
router.get("/perfil", verificarToken, obtenerPerfil);

export default router;
