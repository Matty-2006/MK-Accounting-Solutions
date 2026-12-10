import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { MODULOS } from "../data/modulos";

// Estructura del área privada: barra superior, menú lateral con los módulos y contenido
const Dashboard = () => {
  const navigate = useNavigate();
  const { usuario, logout } = useAuth();
  const [saliendo, setSaliendo] = useState(false);

  const manejarSalida = async () => {
    setSaliendo(true);
    await logout();
    navigate("/login", { replace: true });
  };

  const iniciales = `${usuario?.nombre?.[0] ?? ""}${usuario?.apellido?.[0] ?? ""}`.toUpperCase();

  return (
    <div className="panel">
      <header className="panel__barra">
        <img className="panel__logo" src="/logo-mk.png" alt="MK Accounting Solutions" />
        <div className="panel__usuario">
          <span className="avatar">{iniciales}</span>
          <span className="panel__nombre">
            {usuario?.nombre} {usuario?.apellido}
            <small>{usuario?.rol}</small>
          </span>
          <button className="boton boton--borde" onClick={manejarSalida} disabled={saliendo}>
            {saliendo ? "Saliendo…" : "Cerrar sesión"}
          </button>
        </div>
      </header>

      <div className="panel__cuerpo">
        <nav className="menu" aria-label="Módulos">
          {MODULOS.map((modulo) => (
            <NavLink
              key={modulo.ruta}
              to={modulo.ruta}
              end={modulo.inicio}
              className={({ isActive }) => `menu__item ${isActive ? "menu__item--activo" : ""}`}
            >
              <span className="menu__icono">{modulo.icono}</span>
              <span className="menu__texto">{modulo.nombre}</span>
              {!modulo.inicio && !modulo.disponible && <span className="menu__pronto">Pronto</span>}
            </NavLink>
          ))}
        </nav>

        <main className="panel__contenido">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
