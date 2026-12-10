import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CheckEmail from "./pages/CheckEmail";
import Confirm from "./pages/Confirm";
import Dashboard from "./layout/Dashboard";
import Panel from "./pages/Panel";
import PlanCuentas from "./pages/modulos/PlanCuentas";
import Asientos from "./pages/modulos/Asientos";
import IngresosEgresos from "./pages/modulos/IngresosEgresos";
import Reportes from "./pages/modulos/Reportes";
import MiCuenta from "./pages/modulos/MiCuenta";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Navigate to="/login" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="check-email" element={<CheckEmail />} />
        <Route path="confirm/:token" element={<Confirm />} />

        {/* Rutas protegidas: solo con sesión iniciada */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<Panel />} />
            <Route path="plan-cuentas" element={<PlanCuentas />} />
            <Route path="asientos" element={<Asientos />} />
            <Route path="ingresos-egresos" element={<IngresosEgresos />} />
            <Route path="reportes" element={<Reportes />} />
            <Route path="mi-cuenta" element={<MiCuenta />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
