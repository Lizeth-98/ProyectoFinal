import { Schema, model } from "mongoose";

const EsquemaCorpus = new Schema({
    texto: { type: String, required: true },
    categoria: { 
        type: String, 
        required: true,
        enum: ['fisica', 'quimica', 'biologia', 'matematicas', 'astronomia']
    },
    procesado: { type: Boolean, default: false }
});

export const modeloCorpus = model("Corpus", EsquemaCorpus);