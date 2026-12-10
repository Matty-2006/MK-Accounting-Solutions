import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation, useNavigate } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import Campo from "../components/Campo";
import Alerta from "../components/Alerta";
import useAuth from "../hooks/useAuth";
import { mensajeDeError } from "../services/api";
import { loginSchema } from "../schemas/authSchemas";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: zodResolver(loginSchema), mode: "onTouched" });

  const manejarLogin = async ({ correo, password }) => {
    setError("");
    try {
      await login(correo, password);
      // Vuelve a la ruta que el usuario quería abrir antes de iniciar sesión
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setError(mensajeDeError(err));
    }
  };

  return (
    <AuthLayout>
      <div className="tarjeta">
        <h1>Iniciar sesión</h1>
        <p className="tarjeta__sub">Ingresa con tu correo y contraseña.</p>
        <Alerta>{error}</Alerta>

        <form onSubmit={handleSubmit(manejarLogin)} noValidate>
          <Campo etiqueta="Correo electrónico" icono="correo" type="email" autoComplete="email" error={errors.correo?.message} {...register("correo")} />
          <Campo etiqueta="Contraseña" icono="candado" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
          <button className="boton" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Ingresando…" : "Ingresar"}
          </button>
        </form>

        <p className="tarjeta__pie">
          ¿No tienes una cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
