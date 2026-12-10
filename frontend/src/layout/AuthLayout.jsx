const icono = (trazos) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">{trazos}</svg>
);

const CARACTERISTICAS = [
  {
    titulo: "Plan de cuentas",
    detalle: "Catálogo contable",
    icono: icono(<><path d="M4 5h16M4 12h16M4 19h16" /><path d="M8 5v14" /></>)
  },
  {
    titulo: "Asientos",
    detalle: "Partida doble",
    icono: icono(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>)
  },
  {
    titulo: "Reportes",
    detalle: "Libros y balance",
    icono: icono(<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>)
  }
];

// Diseño común de las pantallas de acceso: panel de marca a la izquierda y formulario a la derecha.
const AuthLayout = ({ children }) => {
  return (
    <div className="auth">
      <aside className="auth__marca">
        <div className="marca">
          <div className="auth__logo">
            <img src="/logo-mk.png" alt="MK Accounting Solutions" />
          </div>

          <h2>
            Tu contabilidad, <span>simple</span> y en orden.
          </h2>
          <p>Sistema contable básico para pequeños negocios y emprendimientos.</p>

          <ul className="marca__lista">
            {CARACTERISTICAS.map((item) => (
              <li key={item.titulo}>
                <span className="marca__icono">{item.icono}</span>
                <span>
                  <strong>{item.titulo}</strong>
                  <small>{item.detalle}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="marca__pie">© 2026 MK Accounting Solutions · EPN – ESFOT</footer>
      </aside>
      <main className="auth__contenido">
        <img className="auth__logo-grande" src="/logo-mk.png" alt="MK Accounting Solutions" />
        {children}
      </main>
    </div>
  );
};

export default AuthLayout;
