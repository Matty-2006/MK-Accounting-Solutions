import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";
import TokenRevocado from "../models/TokenRevocado.js";

// Protege las rutas privadas: exige un JWT válido, no revocado y de una cuenta activa.
const verificarToken = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        mensaje: "Token no proporcionado"
      });
    }

    const token = authorization.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });

    // Token cerrado con "Cerrar sesión"
    if (await TokenRevocado.exists({ jti: decoded.jti })) {
      return res.status(401).json({
        mensaje: "La sesión fue cerrada. Inicia sesión nuevamente."
      });
    }

    const usuario = await Usuario.findById(decoded.sub);

    if (!usuario || usuario.estado !== "activo") {
      return res.status(401).json({
        mensaje: "Usuario no autorizado"
      });
    }

    req.usuario = usuario;
    req.token = decoded;
    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError" ||
      error.name === "CastError"
    ) {
      return res.status(401).json({
        mensaje: "Token inválido o expirado"
      });
    }

    next(error);
  }
};

export default verificarToken;
