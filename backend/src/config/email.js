import nodemailer from "nodemailer";

// Transporte de correo con Gmail (EMAIL_USER + contraseña de aplicación).
// Si no hay credenciales (desarrollo o pruebas), el correo no se envía:
// se genera en memoria y el enlace se muestra en la consola.
let transporter;

export const correoConfigurado = () =>
  Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD);

const obtenerTransporter = () => {
  if (!transporter) {
    transporter = correoConfigurado()
      ? nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD
          }
        })
      : nodemailer.createTransport({ jsonTransport: true });
  }
  return transporter;
};

export default obtenerTransporter;
