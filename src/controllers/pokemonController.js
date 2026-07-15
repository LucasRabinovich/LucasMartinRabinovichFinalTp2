import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const obtenerPokemonesCsv = async (req, res) => {
    let responseObj = null;
    let statusCode = 200;
    let responseBody = {};

    try {
        const respuestaApi = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=150');
        const pokemones = respuestaApi.data.results;

        let csvContent = "Nombre,URL\n";
        
        pokemones.forEach(pokemon => {
            csvContent += `${pokemon.name},${pokemon.url}\n`;
        });

        const filePath = path.join(__dirname, '../../pokemones.csv');
        await fs.writeFile(filePath, csvContent, 'utf8');

        responseBody = {
            mensaje: "Archivo CSV generado exitosamente",
            ruta: filePath
        };
    } catch (error) {
        statusCode = 500;
        responseBody = {
            statusCode: 500,
            error: "Error al consumir la PokeAPI o generar el archivo"
        };
    }

    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};