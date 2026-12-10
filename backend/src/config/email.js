import nodemailer from "nodemailer";

// Envío de correos. Se usa la primera opción configurada:
//  1. Brevo (API por HTTPS), opcional: útil en servidores que bloquean los puertos SMTP.
//  2. Gmail (SMTP con contraseña de aplicación): en local y en Vercel.
//  3. Sin credenciales: el correo no se envía y el enlace se muestra en la consola.
let transporter;

const usarBrevo = () => Boolean(process.env.BREVO_API_KEY && process.env.EMAIL_USER);
const usarGmail = () => Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD);

export const correoConfigurado = () => usarBrevo() || usarGmail();

// Transporte con la misma forma que Nodemailer (sendMail) que llama a la API de Brevo
const transporteBrevo = {
  sendMail: async ({ to, subject, text, html }) => {
    const respuesta = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "content-type": "application/json",
        accept: "application/json"
      },
      body: JSON.stringify({
        sender: { name: "MK Accounting Solutions", email: process.env.EMAIL_USER },
        to: [{ email: to }],
        subject,
        textContent: text,
        htmlContent: html
      })
    });

    if (!respuesta.ok) {
      throw new Error(`Brevo respondió ${respuesta.status}: ${await respuesta.text()}`);
    }
    return respuesta.json();
  }
};

const obtenerTransporter = () => {
  if (!transporter) {
    if (usarBrevo()) {
      transporter = transporteBrevo;
    } else if (usarGmail()) {
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_APP_PASSWORD
        }
      });
    } else {
      transporter = nodemailer.createTransport({ jsonTransport: true });
    }
  }
  return transporter;
};

export default obtenerTransporter;
