import { z } from "zod";

// Las mismas reglas que valida el backend (validación en ambos lados).
const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/;

const texto = (mensaje) => z.string().trim().min(1, mensaje);

const correo = texto("El correo electrónico es obligatorio")
  .max(100, "El correo electrónico no es válido")
  .pipe(z.email("El correo electrónico no es válido"));

export const reglasPassword = [
  { regla: /.{8,}/, texto: "Mínimo 8 caracteres" },
  { regla: /[A-Z]/, texto: "Una mayúscula" },
  { regla: /[a-z]/, texto: "Una minúscula" },
  { regla: /[0-9]/, texto: "Un número" },
  { regla: /[^A-Za-z0-9]/, texto: "Un símbolo" }
];

export const registroSchema = z
  .object({
    nombre: texto("Los nombres son obligatorios").max(60, "Máximo 60 caracteres").regex(SOLO_LETRAS, "Solo se permiten letras"),
    apellido: texto("Los apellidos son obligatorios").max(60, "Máximo 60 caracteres").regex(SOLO_LETRAS, "Solo se permiten letras"),
    telefono: texto("El teléfono es obligatorio").regex(/^09[0-9]{8}$/, "Ingresa un celular válido de 10 dígitos (09XXXXXXXX)"),
    correo,
    password: z
      .string()
      .min(1, "La contraseña es obligatoria")
      .max(64, "Máximo 64 caracteres")
      .refine((valor) => reglasPassword.every(({ regla }) => regla.test(valor)), "La contraseña no cumple los requisitos de seguridad"),
    confirmarPassword: z.string().min(1, "Confirma tu contraseña")
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"]
  });

export const loginSchema = z.object({
  correo,
  password: z.string().min(1, "La contraseña es obligatoria")
});
