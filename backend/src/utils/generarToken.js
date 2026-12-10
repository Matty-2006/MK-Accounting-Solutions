import crypto from "node:crypto";
import jwt from "jsonwebtoken";

// JWT de sesión. El "jti" identifica al token para poder revocarlo al cerrar sesión.
const generarToken = (usuario) => {
  return jwt.sign(
    {
      rol: usuario.rol
    },
    process.env.JWT_SECRET,
    {
      subject: usuario._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || "2h",
      jwtid: crypto.randomUUID(),
      algorithm: "HS256"
    }
  );
};

export default generarToken;
