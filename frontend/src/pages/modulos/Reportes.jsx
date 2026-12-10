import EncabezadoModulo from "../../components/EncabezadoModulo";

const REPORTES = [
  { nombre: "Libro diario", descripcion: "Todos los asientos en orden cronológico." },
  { nombre: "Libro mayor", descripcion: "Movimientos y saldo de cada cuenta." },
  { nombre: "Balance de comprobación", descripcion: "Sumas y saldos de todas las cuentas para verificar el cuadre." }
];

// Módulo Reportes (se implementará en una próxima entrega)
const Reportes = () => (
  <>
    <EncabezadoModulo
      titulo="Reportes"
      descripcion="Reportes contables generados a partir de los asientos registrados."
    />

    <div className="modulos">
      {REPORTES.map((reporte) => (
        <article key={reporte.nombre} className="modulo modulo--pronto">
          <span className="modulo__estado">Próximamente</span>
          <h3>{reporte.nombre}</h3>
          <p>{reporte.descripcion}</p>
          <button className="boton boton--borde reporte__boton" disabled>Generar</button>
        </article>
      ))}
    </div>
  </>
);

export default Reportes;
