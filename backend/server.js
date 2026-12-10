// Punto de entrada: carga las variables de entorno, conecta MongoDB e inicia el servidor.
import "dotenv/config";
import app from "./src/app.js";
import conectarBD from "./src/config/database.js";

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
  try {
    if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
      throw new Error("Faltan MONGO_URI o JWT_SECRET en el archivo .env");
    }

    await conectarBD();

    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
      console.log(`Documentación de la API: http://localhost:${PORT}/api/docs`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

iniciarServidor();
