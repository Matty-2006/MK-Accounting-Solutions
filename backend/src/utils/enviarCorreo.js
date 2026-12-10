import obtenerTransporter, { correoConfigurado } from "../config/email.js";
import { HORAS_TOKEN_CONFIRMACION } from "./tokenConfirmacion.js";

// Correos generados sin SMTP (desarrollo y pruebas automáticas)
export const correosEnviados = [];

const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const plantilla = (nombre, enlace) => `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Confirma tu cuenta</title></head>
<body style="margin:0;padding:0;background:#eef2f7;font-family:Segoe UI,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;">
        <tr><td style="background:#0b1a3a;padding:28px 32px;">
          <span style="font-size:30px;font-weight:800;color:#ffffff;letter-spacing:1px;">MK</span>
          <span style="font-size:16px;color:#9cc3ff;margin-left:8px;">Accounting Solutions</span>
        </td></tr>
        <tr><td style="height:4px;background:#0a66c8;"></td></tr>
        <tr><td style="padding:32px;color:#1f2a44;font-size:15px;line-height:1.6;">
          <h1 style="margin:0 0 12px;font-size:22px;color:#0b1a3a;">¡Bienvenido/a, ${escapar(nombre)}!</h1>
          <p style="margin:0 0 16px;">Gracias por registrarte en <strong>MK Accounting Solutions</strong>. Para empezar a usar el sistema, confirma tu correo electrónico:</p>
          <p style="margin:24px 0;text-align:center;">
            <a href="${enlace}" style="display:inline-block;background:#0a66c8;color:#ffffff;text-decoration:none;font-weight:600;padding:13px 28px;border-radius:8px;">Confirmar mi cuenta</a>
          </p>
          <p style="margin:0 0 8px;font-size:13px;color:#5b6b85;">El enlace vence en ${HORAS_TOKEN_CONFIRMACION} horas y solo puede usarse una vez.</p>
          <p style="margin:0;font-size:13px;color:#5b6b85;">Si no creaste esta cuenta, ignora este mensaje.</p>
        </td></tr>
        <tr><td style="padding:16px 32px;background:#f5f7fb;font-size:12px;color:#8a97ad;">
          Si el botón no funciona, copia este enlace en tu navegador:<br>
          <span style="color:#0a66c8;word-break:break-all;">${enlace}</span>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

const enviarCorreo = async (usuario, token) => {
  const urlFrontend = (process.env.FRONTEND_URL || "http://localhost:5173").split(",")[0].trim().replace(/\/$/, "");
  const enlace = `${urlFrontend}/confirm/${token}`;

  const mensaje = {
    from: `"MK Accounting Solutions" <${process.env.EMAIL_USER || "no-reply@mkaccounting.com"}>`,
    to: usuario.correo,
    subject: "Bienvenido a MK Accounting Solutions - Confirma tu cuenta",
    text: `Hola ${usuario.nombre}, bienvenido a MK Accounting Solutions.

Para confirmar tu cuenta, abre el siguiente enlace:

${enlace}

El enlace vence en ${HORAS_TOKEN_CONFIRMACION} horas.

Si no solicitaste esta cuenta, ignora este mensaje.`,
    html: plantilla(usuario.nombre, enlace)
  };

  await obtenerTransporter().sendMail(mensaje);

  if (!correoConfigurado()) {
    correosEnviados.push({ ...mensaje, enlace, token });
    if (process.env.NODE_ENV !== "test") {
      console.log(`[correo] Correo no configurado (Brevo o Gmail). Enlace para ${usuario.correo}:\n  ${enlace}`);
    }
  }
};

export default enviarCorreo;
