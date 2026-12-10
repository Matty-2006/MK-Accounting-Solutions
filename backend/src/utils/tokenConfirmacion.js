import crypto from "node:crypto";

const HORAS_VALIDEZ = 24;

export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

// Token aleatorio de 256 bits. En la base de datos se guarda solo su hash.
export const generarTokenConfirmacion = () => {
  const token = crypto.randomBytes(32).toString("hex");

  return {
    token,
    tokenHash: hashToken(token),
    expiracion: new Date(Date.now() + HORAS_VALIDEZ * 60 * 60 * 1000)
  };
};

export const HORAS_TOKEN_CONFIRMACION = HORAS_VALIDEZ;
