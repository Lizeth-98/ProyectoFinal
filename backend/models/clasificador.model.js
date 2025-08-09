import { Schema, model } from "mongoose";

const EsquemaClasificador = new Schema({
    nombre: { type: String, default: "ClasificadorCientifico" },
    modelo: { type: Object, required: true },
    fechaActualizacion: { type: Date, default: Date.now },
    precision: Number
});

export const modeloClasificador = model("Clasificador", EsquemaClasificador);