import { useState } from "react";
import EncabezadoModulo from "../../components/EncabezadoModulo";
import TablaVacia from "../../components/TablaVacia";

// Módulo Ingresos y egresos (se implementará en una próxima entrega)
const IngresosEgresos = () => {
  const [pestana, setPestana] = useState("ingresos");

  return (
    <>
      <EncabezadoModulo
        titulo="Ingresos y egresos"
        descripcion="Registro de los cobros y pagos del negocio."
      >
        <button className="boton" disabled>Nuevo movimiento</button>
      </EncabezadoModulo>

      <div className="resumen">
        <div className="resumen__item"><small>Ingresos del mes</small><strong>$ 0.00</strong></div>
        <div className="resumen__item"><small>Egresos del mes</small><strong>$ 0.00</strong></div>
        <div className="resumen__item"><small>Saldo</small><strong>$ 0.00</strong></div>
      </div>

      <div className="pestanas" role="tablist">
        <button role="tab" aria-selected={pestana === "ingresos"} className={pestana === "ingresos" ? "activa" : ""} onClick={() => setPestana("ingresos")}>Ingresos</button>
        <button role="tab" aria-selected={pestana === "egresos"} className={pestana === "egresos" ? "activa" : ""} onClick={() => setPestana("egresos")}>Egresos</button>
      </div>

      <TablaVacia
        columnas={["Fecha", "Descripción", "Cuenta", "Forma de pago", "Monto"]}
        mensaje={`Aún no hay ${pestana} registrados. Este módulo estará disponible en la próxima entrega.`}
      />
    </>
  );
};

export default IngresosEgresos;
