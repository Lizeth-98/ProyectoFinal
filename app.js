import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import clasificacionRoutes from "./backend/routes/clasificacion.routes.js";

dotenv.config();

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/clasificadorCientifico")
.then(() => {
    console.log("Conexión exitosa a MongoDB");
})
.catch(error => {
    console.error("Error conectando a MongoDB:", error);
});

// Configuración de Express
const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api", clasificacionRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});