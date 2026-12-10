// Módulos del sistema contable. Cada uno tiene su propia sección (ruta) dentro del Dashboard.
// En esta entrega solo funciona "Usuarios y acceso"; los demás quedan preparados para las siguientes.

const icono = (trazos) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">{trazos}</svg>
);

export const MODULOS = [
  {
    ruta: "/dashboard",
    nombre: "Inicio",
    descripcion: "Resumen del sistema",
    icono: icono(<><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></>),
    inicio: true
  },
  {
    ruta: "/dashboard/plan-cuentas",
    nombre: "Plan de cuentas",
    descripcion: "Catálogo de activos, pasivos, patrimonio, ingresos y gastos",
    icono: icono(<><path d="M4 5h16M4 12h16M4 19h16" /><path d="M8 5v14" /></>)
  },
  {
    ruta: "/dashboard/asientos",
    nombre: "Asientos contables",
    descripcion: "Comprobantes de diario con partida doble (debe = haber)",
    icono: icono(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>)
  },
  {
    ruta: "/dashboard/ingresos-egresos",
    nombre: "Ingresos y egresos",
    descripcion: "Registro de cobros y pagos del negocio",
    icono: icono(<><path d="M7 17V7M4 10l3-3 3 3" /><path d="M17 7v10M14 14l3 3 3-3" /></>)
  },
  {
    ruta: "/dashboard/reportes",
    nombre: "Reportes",
    descripcion: "Libro diario, libro mayor y balance de comprobación",
    icono: icono(<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>)
  },
  {
    ruta: "/dashboard/mi-cuenta",
    nombre: "Usuarios y acceso",
    descripcion: "Registro, activación, inicio de sesión y datos de tu cuenta",
    icono: icono(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
    disponible: true
  }
];
