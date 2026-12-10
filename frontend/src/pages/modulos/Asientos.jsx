import EncabezadoModulo from "../../components/EncabezadoModulo";
import TablaVacia from "../../components/TablaVacia";

// Módulo Asientos contables (se implementará en una próxima entrega)
const Asientos = () => (
  <>
    <EncabezadoModulo
      titulo="Asientos contables"
      descripcion="Comprobantes de diario con partida doble: el total del debe debe ser igual al del haber."
    >
      <button className="boton" disabled>Nuevo asiento</button>
    </EncabezadoModulo>

    <TablaVacia
      columnas={["N.º", "Fecha", "Concepto", "Debe", "Haber", "Estado"]}
      mensaje="Aún no hay asientos registrados. Este módulo estará disponible en la próxima entrega."
    />
  </>
);

export default Asientos;
