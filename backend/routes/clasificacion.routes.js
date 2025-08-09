import express from "express";
import { 
    inicializarDatos, 
    entrenarModelo, 
    clasificarTexto 
} from "../controllers/clasificacion.controller.js";

const router = express.Router();

// Ruta para inicializar datos (solo desarrollo)
router.get('/inicializar', async (req, res) => {
    try {
        await inicializarDatos();
        res.json({ mensaje: "Datos inicializados correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Ruta para entrenar el modelo
router.get('/entrenar', async (req, res) => {
    try {
        await entrenarModelo();
        res.json({ mensaje: "Modelo entrenado correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Ruta para clasificar texto
router.post('/clasificar', async (req, res) => {
    try {
        const { texto } = req.body;
        if (!texto) {
            return res.status(400).json({ error: "Texto requerido" });
        }
        
        const resultado = await clasificarTexto(texto);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;