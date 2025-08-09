import { Schema, model } from "mongoose";

const EsquemaStopwords = new Schema({
    idioma: { type: String, default: "español" },
    palabras: [String],
    palabrasCientificas: [String] 
});

export const modeloStopwords = model("Stopwords", EsquemaStopwords);