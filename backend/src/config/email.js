import nodemailer from "nodemailer";

// Brevo si hay BREVO_API_KEY, Gmail si hay contraseña de aplicación; sin ninguno el correo no se envía.
let transporter;

const usarBrevo = () => Boolean(process.env.BREVO_API_KEY && process.env.EMAIL_USER);
const usarGmail = () => Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD);

export const correoConfigurado = () => usarBrevo() || usarGmail();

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
