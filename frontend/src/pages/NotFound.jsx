import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="vacio">
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <Link className="boton" to="/login">Volver al inicio</Link>
    </div>
  );
};

export default NotFound;
