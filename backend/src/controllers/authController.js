import Usuario from "../models/Usuario.js";
import TokenRevocado from "../models/TokenRevocado.js";
import generarToken from "../utils/generarToken.js";
import enviarCorreo from "../utils/enviarCorreo.js";
import { generarTokenConfirmacion, hashToken } from "../utils/tokenConfirmacion.js";

// Datos del usuario que se pueden devolver al cliente (sin contraseña ni tokens)
const datosPublicos = (usuario) => ({
  id: usuario._id,
  nombre: usuario.nombre,
  apellido: usuario.apellido,
  telefono: usuario.telefono,
  correo: usuario.correo,
  rol: usuario.rol,
  estado: usuario.estado,
  ultimoAcceso: usuario.ultimoAcceso
});

// POST /api/auth/register
const registrarUsuario = async (req, res) => {
  try {
    // Los datos ya vienen validados y limpios por validarRegistro
    const { nombre, apellido, telefono, correo, password } = req.body;

    const existeUsuario = await Usuario.findOne({ correo });

    if (existeUsuario) {
      return res.status(409).json({
        mensaje: "El correo ya está registrado"
      });
    }

    const { token, tokenHash, expiracion } = generarTokenConfirmacion();

    const usuario = await Usuario.create({
      nombre,
      apellido,
      telefono,
      correo,
      password,
      // Política de registro: el rol y el estado nunca se toman del cliente
      rol: "contador",
      estado: "pendiente",
      tokenConfirmacion: tokenHash,
      tokenConfirmacionExpira: expiracion
    });

    try {
      await enviarCorreo(usuario, token);
    } catch (errorCorreo) {
      // Sin correo no hay forma de activar la cuenta: se elimina para poder registrarse otra vez
      await Usuario.deleteOne({ _id: usuario._id });
      console.error("Error al enviar correo:", errorCorreo.message);

      return res.status(503).json({
        mensaje: "No se pudo enviar el correo de confirmación. Intenta registrarte nuevamente."
      });
    }

    return res.status(201).json({
      mensaje: "Usuario registrado. Revisa tu correo para confirmar tu cuenta.",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        correo: usuario.correo,
        estado: usuario.estado
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        mensaje: "El correo ya está registrado"
      });
    }

    console.error("Error al registrar usuario:", error);

    return res.status(500).json({
      mensaje: "Error al registrar usuario"
    });
  }
};

// POST /api/auth/confirm/:token
const confirmarCuenta = async (req, res) => {
  try {
    const { token } = req.params;

    if (!/^[a-f0-9]{64}$/.test(token || "")) {
      return res.status(400).json({
        mensaje: "Enlace de confirmación inválido"
      });
    }

    const usuario = await Usuario.findOne({
      tokenConfirmacion: hashToken(token)
    }).select("+tokenConfirmacion +tokenConfirmacionExpira");

    if (!usuario) {
      return res.status(400).json({
        mensaje: "El enlace es inválido o ya fue usado"
      });
    }

    if (usuario.tokenConfirmacionExpira < new Date()) {
      return res.status(400).json({
        mensaje: "El enlace de confirmación ha expirado"
      });
    }

    usuario.estado = "activo";
    usuario.confirmadoEn = new Date();
    // El token se invalida para que no pueda reutilizarse
    usuario.tokenConfirmacion = undefined;
    usuario.tokenConfirmacionExpira = undefined;
    await usuario.save();

    return res.status(200).json({
      mensaje: "Correo confirmado correctamente. Ya puedes iniciar sesión."
    });
  } catch (error) {
    console.error("Error al confirmar correo:", error);

    return res.status(500).json({
      mensaje: "Error al confirmar la cuenta"
    });
  }
};

// POST /api/auth/login
const iniciarSesion = async (req, res) => {
  try {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ correo }).select("+password");

    // Mismo mensaje si el correo no existe o la contraseña falla, para no revelar qué cuentas existen
    if (!usuario || !(await usuario.compararPassword(password))) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas"
      });
    }

    if (usuario.estado !== "activo") {
      return res.status(403).json({
        mensaje: "Debes confirmar tu correo antes de iniciar sesión. Revisa tu bandeja de entrada."
      });
    }

    usuario.ultimoAcceso = new Date();
    await usuario.save();

    return res.json({
      mensaje: "Inicio de sesión correcto",
      token: generarToken(usuario),
      usuario: datosPublicos(usuario)
    });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);

    return res.status(500).json({
      mensaje: "Error al iniciar sesión"
    });
  }
};

// POST /api/auth/logout
const cerrarSesion = async (req, res) => {
  try {
    const { jti, exp } = req.token;

    // El JWT queda revocado hasta su vencimiento
    await TokenRevocado.updateOne(
      { jti },
      { jti, expiraEn: new Date(exp * 1000) },
      { upsert: true }
    );

    return res.json({
      mensaje: "Sesión cerrada correctamente"
    });
  } catch (error) {
    console.error("Error al cerrar sesión:", error);

    return res.status(500).json({
      mensaje: "Error al cerrar sesión"
    });
  }
};

// GET /api/auth/perfil
const obtenerPerfil = async (req, res) => {
  res.status(200).json({
    mensaje: "Perfil obtenido correctamente",
    usuario: datosPublicos(req.usuario)
  });
};

export {
  registrarUsuario,
  confirmarCuenta,
  iniciarSesion,
  cerrarSesion,
  obtenerPerfil
};
