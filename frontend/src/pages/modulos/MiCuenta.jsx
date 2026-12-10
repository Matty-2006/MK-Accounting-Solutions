import { useEffect, useState } from "react";
import EncabezadoModulo from "../../components/EncabezadoModulo";
import Alerta from "../../components/Alerta";
import { obtenerPerfil } from "../../services/authService";
import { mensajeDeError } from "../../services/api";

// Módulo de usuarios y acceso: datos de la cuenta autenticada (ruta protegida del backend)
const MiCuenta = () => {
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerPerfil()
      .then((respuesta) => setPerfil(respuesta.usuario))
      .catch((err) => setError(mensajeDeError(err)));
  }, []);

  return (
    <>
      <EncabezadoModulo
        titulo="Usuarios y acceso"
        descripcion="Datos de tu cuenta en MK Accounting Solutions."
        disponible
      />
      <Alerta>{error}</Alerta>

      {perfil && (
        <section className="cuenta">
          <dl>
            <div><dt>Nombres</dt><dd>{perfil.nombre}</dd></div>
            <div><dt>Apellidos</dt><dd>{perfil.apellido}</dd></div>
            <div><dt>Correo</dt><dd>{perfil.correo}</dd></div>
            <div><dt>Teléfono</dt><dd>{perfil.telefono}</dd></div>
            <div><dt>Rol</dt><dd className="capital">{perfil.rol}</dd></div>
            <div><dt>Estado</dt><dd className="activo">{perfil.estado}</dd></div>
            <div><dt>Último acceso</dt><dd>{new Date(perfil.ultimoAcceso).toLocaleString("es-EC")}</dd></div>
          </dl>
        </section>
      )}
    </>
  );
};

export default MiCuenta;
