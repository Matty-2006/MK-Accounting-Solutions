import { z } from "zod";

// Validación estricta de las entradas de registro e inicio de sesión (Zod).
// Las mismas reglas se aplican en el frontend.

const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/;

const texto = (mensaje) =>
  z.string({ error: mensaje }).trim().min(1, mensaje);

const correo = texto("El correo electrónico es obligatorio")
  .max(100, "El correo electrónico no es válido")
  .toLowerCase()
  .pipe(z.email("El correo electrónico no es válido"));

// Política de contraseñas: 8 a 64 caracteres, mayúscula, minúscula, número y símbolo
const password = z
  .string({ error: "La contraseña es obligatoria" })
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .max(64, "La contraseña no puede superar 64 caracteres")
  .regex(/[a-z]/, "La contraseña debe incluir una letra minúscula")
  .regex(/[A-Z]/, "La contraseña debe incluir una letra mayúscula")
  .regex(/[0-9]/, "La contraseña debe incluir un número")
  .regex(/[^A-Za-z0-9]/, "La contraseña debe incluir un símbolo");

const esquemaRegistro = z
  .object({
    nombre: texto("Los nombres son obligatorios")
      .max(60, "Máximo 60 caracteres")
      .regex(SOLO_LETRAS, "Los nombres solo pueden contener letras"),
    apellido: texto("Los apellidos son obligatorios")
      .max(60, "Máximo 60 caracteres")
      .regex(SOLO_LETRAS, "Los apellidos solo pueden contener letras"),
    telefono: texto("El teléfono es obligatorio")
      .regex(/^09[0-9]{8}$/, "Ingresa un celular válido de 10 dígitos (09XXXXXXXX)"),
    correo,
    password,
    confirmarPassword: z
      .string({ error: "Confirma tu contraseña" })
      .min(1, "Confirma tu contraseña")
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"]
  });

const esquemaLogin = z.object({
  correo,
  password: z
    .string({ error: "La contraseña es obligatoria" })
    .min(1, "La contraseña es obligatoria")
    .max(64, "La contraseña no es válida")
});

// Crea un middleware que valida req.body. Solo deja pasar los campos permitidos
// (el rol u otros campos enviados por el cliente se descartan).
const validar = (esquema) => (req, res, next) => {
  const resultado = esquema.safeParse(req.body ?? {});

  if (!resultado.success) {
    return res.status(400).json({
      mensaje: "Datos inválidos",
      errores: resultado.error.issues.map((issue) => ({
        campo: issue.path.join("."),
        mensaje: issue.message
      }))
    });
  }

  req.body = resultado.data;
  next();
};

export const validarRegistro = validar(esquemaRegistro);
export const validarLogin = validar(esquemaLogin);
