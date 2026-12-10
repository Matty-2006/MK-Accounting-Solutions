import mongoose from "mongoose";

// JWT invalidados al cerrar sesión. MongoDB los borra solo cuando vencen (índice TTL).
const tokenRevocadoSchema = new mongoose.Schema(
  {
    jti: {
      type: String,
      required: true,
      unique: true
    },
    expiraEn: {
      type: Date,
      required: true,
      index: { expires: 0 }
    }
  },
  {
    timestamps: true,
    collection: "tokens_revocados"
  }
);

const TokenRevocado = mongoose.model("TokenRevocado", tokenRevocadoSchema);

export default TokenRevocado;
