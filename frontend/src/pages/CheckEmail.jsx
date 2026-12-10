import { Link, useLocation } from "react-router";
import AuthLayout from "../layout/AuthLayout";

// Página de notificación: indica al usuario que revise su correo
const CheckEmail = () => {
  const correo = useLocation().state?.correo;

  return (
    <AuthLayout>
      <div className="tarjeta tarjeta--centro">
        <div className="icono icono--info" aria-hidden="true">✉</div>
        <h1>Revisa tu correo electrónico</h1>
        <p>
          Te enviamos un mensaje de bienvenida {correo ? <>a <strong>{correo}</strong> </> : ""}con un enlace para confirmar tu cuenta.
        </p>
        <p className="tarjeta__nota">
          El enlace vence en 24 horas. Si no lo ves, revisa la carpeta de spam o correo no deseado.
          No podrás iniciar sesión hasta confirmar tu cuenta.
        </p>
        <Link className="boton boton--secundario" to="/login">Ir a iniciar sesión</Link>
      </div>
    </AuthLayout>
  );
};

export default CheckEmail;
