import rateLimit from "express-rate-limit";

const omitirEnPruebas = () => process.env.NODE_ENV === "test";

export const limitarLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: omitirEnPruebas,
  message: {
    mensaje: "Demasiados intentos de inicio de sesión. Intenta nuevamente en 15 minutos."
  }
});

export const limitarRegistro = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: omitirEnPruebas,
  message: {
    mensaje: "Demasiados registros desde esta conexión. Intenta más tarde."
  }
});
