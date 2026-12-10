import { useState } from "react";
import { Link, useParams } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import { confirmarCuenta } from "../services/authService";
import { mensajeDeError } from "../services/api";

// Página de activación: el usuario confirma su correo con el enlace recibido
const Confirm = () => {
  const { token } = useParams();
  const [estado, setEstado] = useState("pendiente");
  const [mensaje, setMensaje] = useState("");

  const manejarConfirmacion = async () => {
    setEstado("cargando");
    try {
      const respuesta = await confirmarCuenta(token);
      setMensaje(respuesta.mensaje);
      setEstado("confirmado");
    } catch (error) {
      setMensaje(mensajeDeError(error));
      setEstado("error");
    }
  };

  const titulos = {
    pendiente: "Confirma tu cuenta",
    cargando: "Confirmando cuenta…",
    confirmado: "¡Cuenta activada!",
    error: "No se pudo activar la cuenta"
  };

  return (
    <AuthLayout>
      <div className="tarjeta tarjeta--centro">
        {estado === "cargando" && <div className="spinner" aria-label="Cargando" />}
        {estado === "pendiente" && <div className="icono icono--info" aria-hidden="true">✉</div>}
        {estado === "confirmado" && <div className="icono icono--exito" aria-hidden="true">✓</div>}
        {estado === "error" && <div className="icono icono--error" aria-hidden="true">✕</div>}

        <h1>{titulos[estado]}</h1>
        <p>{mensaje || "Presiona el botón para activar tu cuenta de MK Accounting Solutions."}</p>

        {estado === "pendiente" && (
          <button className="boton" onClick={manejarConfirmacion}>Confirmar mi cuenta</button>
        )}
        {estado === "confirmado" && (
          <Link className="boton" to="/login">Iniciar sesión</Link>
        )}
        {estado === "error" && (
          <Link className="boton boton--secundario" to="/register">Volver al registro</Link>
        )}
      </div>
    </AuthLayout>
  );
};

export default Confirm;
