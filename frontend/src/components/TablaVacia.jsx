const TablaVacia = ({ columnas, mensaje = "Todavía no hay registros." }) => (
  <div className="tabla-contenedor">
    <table className="tabla">
      <thead>
        <tr>
          {columnas.map((columna) => (
            <th key={columna}>{columna}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="tabla__vacia" colSpan={columnas.length}>{mensaje}</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export default TablaVacia;
