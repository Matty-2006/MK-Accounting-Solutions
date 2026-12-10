import mongoose from "mongoose";

// Conexión a MongoDB con la cadena del archivo .env
const conectarBD = async (uri = process.env.MONGO_URI) => {
  try {
    await mongoose.connect(uri);
    console.log("MongoDB conectado correctamente.");
  } catch (error) {
    console.error("Error al conectar MongoDB:", error.message);
    throw error;
  }
};

export const desconectarBD = () => mongoose.disconnect();

export default conectarBD;
