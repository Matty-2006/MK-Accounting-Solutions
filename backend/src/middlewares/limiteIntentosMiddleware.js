import rateLimit from "express-rate-limit";

// En las pruebas automáticas no se limita
const omitirEnPruebas = () => process.env.NODE_ENV === "test";

// Límite por IP para el login: 10 intentos cada 15 minutos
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

// Límite por IP para el registro: 10 registros por hora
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
