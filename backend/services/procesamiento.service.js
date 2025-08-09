import natural from "natural";
import { modeloStopwords } from "../models/stopwords.model.js";

const tokenizer = new natural.WordTokenizer();
const stemmer = natural.PorterStemmer;

export const procesarTexto = async (texto) => {
    try {
        // 1. Obtener stopwords generales y científicas
        const stopwordsDoc = await modeloStopwords.findOne();
        const todasStopwords = [
            ...stopwordsDoc.palabras,
            ...stopwordsDoc.palabrasCientificas
        ];
        
        // 2. Normalización
        let procesado = texto.toLowerCase()
                            .replace(/[^\w\sáéíóúüñÁÉÍÓÚÜÑ]/g, '')
                            .replace(/\d+/g, '');
        
        // 3. Tokenización
        let tokens = tokenizer.tokenize(procesado);
        
        // 4. Eliminación de stopwords
        tokens = tokens.filter(token => !todasStopwords.includes(token));
        
        // 5. Stemming
        tokens = tokens.map(token => stemmer.stem(token));
        
        return tokens.join(' ');
    } catch (error) {
        console.error("Error procesando texto:", error);
        throw error;
    }
};