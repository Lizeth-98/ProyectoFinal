import { modeloCorpus } from "../models/corpus.model.js";
import { modeloClasificador } from "../models/clasificador.model.js";
import { procesarTexto } from "../services/procesamiento.service.js";
import natural from "natural";

const clasificador = new natural.BayesClassifier();

export const inicializarDatos = async () => {
    try {
        // Insertar datos iniciales de corpus científico
        await modeloCorpus.create([
            {
                texto: "La teoría de la relatividad general explica la gravitación",
                categoria: "fisica"
            },
            {
                texto: "La fotosíntesis es el proceso de conversión de luz en energía química",
                categoria: "biologia"
            },
            {
                texto: "El ácido sulfúrico es un compuesto químico altamente corrosivo",
                categoria: "quimica"
            },
            {
                texto: "Las ecuaciones diferenciales son fundamentales en modelado matemático",
                categoria: "matematicas"
            },
            {
                texto: "Los agujeros negros supermasivos se encuentran en el centro de las galaxias",
                categoria: "astronomia"
            },
            // Más textos científicos...
        ]);

        // Insertar stopwords científicas
        await modeloStopwords.create({
            palabrasCientificas: [
                "método", "estudio", "investigación", "resultados", 
                "discusión", "conclusión", "figura", "tabla",
                "datos", "análisis", "métodos", "materiales"
            ]
        });

        console.log("Datos iniciales insertados");
    } catch (error) {
        console.error("Error inicializando datos:", error);
    }
};

export const entrenarModelo = async () => {
    try {
        const corpus = await modeloCorpus.find({ procesado: false });
        
        for (const documento of corpus) {
            const textoProcesado = await procesarTexto(documento.texto);
            clasificador.addDocument(textoProcesado, documento.categoria);
        }
        
        clasificador.train();
        
        // Guardar el modelo entrenado
        await modeloClasificador.create({
            modelo: JSON.parse(JSON.stringify(clasificador)),
            precision: calcularPrecision() // Función hipotética
        });
        
        console.log("Modelo entrenado y guardado");
    } catch (error) {
        console.error("Error entrenando modelo:", error);
    }
};

export const clasificarTexto = async (texto) => {
    try {
        const textoProcesado = await procesarTexto(texto);
        const resultado = clasificador.classify(textoProcesado);
        const probabilidades = clasificador.getClassifications(textoProcesado);
        
        return {
            categoria: resultado,
            probabilidades,
            textoProcesado
        };
    } catch (error) {
        console.error("Error clasificando texto:", error);
        throw error;
    }
};