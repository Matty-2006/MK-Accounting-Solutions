// Manejador final de errores: no expone detalles internos al cliente.
const errorMiddleware = (error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      mensaje: "El cuerpo de la solicitud no es un JSON válido"
    });
  }

  console.error("Error del servidor:", error);

  const estado = error.status || error.statusCode || 500;

  res.status(estado).json({
    mensaje: estado === 500 ? "Error interno del servidor" : error.message
  });
};

export default errorMiddleware;
