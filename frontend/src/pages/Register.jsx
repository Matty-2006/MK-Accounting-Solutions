import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import Campo from "../components/Campo";
import Alerta from "../components/Alerta";
import { registrarUsuario } from "../services/authService";
import { mensajeDeError } from "../services/api";
import { registroSchema, reglasPassword } from "../schemas/authSchemas";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setError: setErrorCampo,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: zodResolver(registroSchema), mode: "onTouched" });

  const password = watch("password") || "";

  const manejarRegistro = async (datos) => {
    setError("");
    try {
      const respuesta = await registrarUsuario(datos);
      navigate("/check-email", { state: { correo: respuesta.usuario.correo } });
    } catch (err) {
      // Errores por campo que devuelve el backend
      const errores = err.response?.data?.errores;
      if (errores) {
        errores.forEach(({ campo, mensaje }) => setErrorCampo(campo, { message: mensaje }));
      } else {
        setError(mensajeDeError(err));
      }
    }
  };

  return (
    <AuthLayout>
      <div className="tarjeta tarjeta--ancha">
        <h1>Crear cuenta</h1>
        <p className="tarjeta__sub">Completa tus datos para registrarte en el sistema.</p>
        <Alerta>{error}</Alerta>

        <form onSubmit={handleSubmit(manejarRegistro)} noValidate>
          <div className="fila">
            <Campo etiqueta="Nombres" icono="usuario" autoComplete="given-name" error={errors.nombre?.message} {...register("nombre")} />
            <Campo etiqueta="Apellidos" icono="usuario" autoComplete="family-name" error={errors.apellido?.message} {...register("apellido")} />
          </div>
          <div className="fila">
            <Campo etiqueta="Teléfono celular" icono="telefono" placeholder="09XXXXXXXX" inputMode="numeric" maxLength={10} autoComplete="tel" error={errors.telefono?.message} {...register("telefono")} />
            <Campo etiqueta="Correo electrónico" icono="correo" type="email" autoComplete="email" error={errors.correo?.message} {...register("correo")} />
          </div>
          <div className="fila">
            <Campo etiqueta="Contraseña" icono="candado" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
            <Campo etiqueta="Confirmar contraseña" icono="candado" type="password" autoComplete="new-password" error={errors.confirmarPassword?.message} {...register("confirmarPassword")} />
          </div>
          <ul className="requisitos">
            {reglasPassword.map(({ regla, texto }) => (
              <li key={texto} className={regla.test(password) ? "ok" : ""}>{texto}</li>
            ))}
          </ul>

          <button className="boton" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </form>

        <p className="tarjeta__pie">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
