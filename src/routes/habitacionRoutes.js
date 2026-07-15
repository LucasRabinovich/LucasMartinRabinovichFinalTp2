import express from 'express';
import { crearHabitacion, listarHabitaciones, obtenerHabitacionPorId, editarHabitacion, eliminarHabitacion } from '../controllers/habitacionController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', crearHabitacion);
router.get('/', listarHabitaciones);
router.get('/:id', obtenerHabitacionPorId);
router.put('/:id', verifyToken, editarHabitacion);
router.delete('/:id', verifyToken, eliminarHabitacion);

export default router;