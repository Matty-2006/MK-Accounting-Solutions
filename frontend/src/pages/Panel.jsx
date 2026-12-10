import { Link } from "react-router";
import useAuth from "../hooks/useAuth";
import { MODULOS } from "../data/modulos";

// Página de inicio del Dashboard: solo la ven los usuarios autenticados
const Panel = () => {
  const { usuario } = useAuth();
  const modulos = MODULOS.filter((modulo) => !modulo.inicio);

  return (
    <>
      <section className="bienvenida">
        <h1>Bienvenido/a, {usuario?.nombre}</h1>
        <p>Este es el panel principal de MK Accounting Solutions. Elige un módulo para empezar.</p>
      </section>

      <h2 className="panel__titulo">Módulos del sistema</h2>
      <div className="modulos">
        {modulos.map((modulo) => (
          <Link key={modulo.ruta} to={modulo.ruta} className={`modulo ${modulo.disponible ? "" : "modulo--pronto"}`}>
            <span className="modulo__icono">{modulo.icono}</span>
            <span className="modulo__estado">{modulo.disponible ? "Disponible" : "Próximamente"}</span>
            <h3>{modulo.nombre}</h3>
            <p>{modulo.descripcion}</p>
          </Link>
        ))}
      </div>
    </>
  );
};

export default Panel;
