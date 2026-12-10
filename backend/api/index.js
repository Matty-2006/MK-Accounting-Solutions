// Punto de entrada en Vercel: cada petición llega a esta función.
// La conexión a MongoDB se reutiliza mientras la función siga activa.
import app from "../src/app.js";
import conectarBD from "../src/config/database.js";

let conexion;

export default async function handler(req, res) {
  try {
    conexion ??= conectarBD();
    await conexion;
  } catch {
    conexion = undefined;
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.end(JSON.stringify({ mensaje: "No se pudo conectar a la base de datos" }));
  }

  return app(req, res);
}
