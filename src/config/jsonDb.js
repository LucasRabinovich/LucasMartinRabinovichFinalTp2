import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '../../database.json');

export const readDB = async () => {
    let result = { habitaciones: [] };
    
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        result = JSON.parse(data);
    } catch (error) {
        result = { habitaciones: [] };
    }
    
    return result;
};

export const writeDB = async (data) => {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
};