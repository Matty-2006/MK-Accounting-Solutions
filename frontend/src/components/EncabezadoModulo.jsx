// Título de cada sección del Dashboard
const EncabezadoModulo = ({ titulo, descripcion, disponible = false, children }) => (
  <header className="modulo-cabecera">
    <div>
      <span className={`etiqueta ${disponible ? "etiqueta--ok" : ""}`}>
        {disponible ? "Disponible" : "Próximamente"}
      </span>
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
    </div>
    {children && <div className="modulo-cabecera__acciones">{children}</div>}
  </header>
);

export default EncabezadoModulo;
