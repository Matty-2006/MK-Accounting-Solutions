import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },
    apellido: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },
    telefono: {
      type: String,
      required: true,
      trim: true,
      match: /^09[0-9]{8}$/
    },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    // Solo se guarda el hash bcrypt, nunca la contraseña en texto plano
    password: {
      type: String,
      required: true,
      select: false
    },
    rol: {
      type: String,
      enum: ["administrador", "contador"],
      default: "contador"
    },
    estado: {
      type: String,
      enum: ["pendiente", "activo"],
      default: "pendiente"
    },
    // Hash SHA-256 del token de confirmación (el token original solo viaja en el correo)
    tokenConfirmacion: {
      type: String,
      select: false
    },
    tokenConfirmacionExpira: {
      type: Date,
      select: false
    },
    confirmadoEn: Date,
    ultimoAcceso: Date
  },
  {
    timestamps: true,
    collection: "usuarios"
  }
);

usuarioSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 10);
});

usuarioSchema.methods.compararPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
