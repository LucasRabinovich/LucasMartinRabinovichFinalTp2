import express from 'express';
import { obtenerPokemonesCsv } from '../controllers/pokemonController.js';

const router = express.Router();

router.get('/generar-csv', obtenerPokemonesCsv);

export default router;