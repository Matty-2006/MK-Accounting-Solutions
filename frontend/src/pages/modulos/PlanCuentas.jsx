import EncabezadoModulo from "../../components/EncabezadoModulo";
import TablaVacia from "../../components/TablaVacia";

// Grupos principales del plan de cuentas
const GRUPOS = [
  { codigo: "1", nombre: "Activo", naturaleza: "Deudora" },
  { codigo: "2", nombre: "Pasivo", naturaleza: "Acreedora" },
  { codigo: "3", nombre: "Patrimonio", naturaleza: "Acreedora" },
  { codigo: "4", nombre: "Ingresos", naturaleza: "Acreedora" },
  { codigo: "5", nombre: "Gastos", naturaleza: "Deudora" }
];

// Módulo Plan de cuentas (se implementará en una próxima entrega)
const PlanCuentas = () => (
  <>
    <EncabezadoModulo
      titulo="Plan de cuentas"
      descripcion="Catálogo de cuentas contables del negocio, organizado por grupos."
    >
      <button className="boton" disabled>Nueva cuenta</button>
    </EncabezadoModulo>

    <div className="grupos">
      {GRUPOS.map((grupo) => (
        <div key={grupo.codigo} className="grupo">
          <span className="grupo__codigo">{grupo.codigo}</span>
          <strong>{grupo.nombre}</strong>
          <small>Naturaleza {grupo.naturaleza.toLowerCase()}</small>
        </div>
      ))}
    </div>

    <TablaVacia
      columnas={["Código", "Cuenta", "Grupo", "Naturaleza", "Estado"]}
      mensaje="Aún no hay cuentas registradas. Este módulo estará disponible en la próxima entrega."
    />
  </>
);

export default PlanCuentas;
