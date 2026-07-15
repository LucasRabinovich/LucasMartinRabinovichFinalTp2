import { readDB, writeDB } from '../config/jsonDb.js';
import crypto from 'crypto';

export const crearHabitacion = async (req, res) => {
    let responseObj = null;
    let statusCode = 201;
    let responseBody = {};

    const { nombre, plazasDisponibles, fechaAlta } = req.body;

    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
        statusCode = 400;
        responseBody = {
            statusCode: 400,
            error: "El nombre es requerido y no puede estar vacio"
        };
    } else if (plazasDisponibles === undefined || !Number.isInteger(plazasDisponibles) || plazasDisponibles < 0) {
        statusCode = 400;
        responseBody = {
            statusCode: 400,
            error: "plazasDisponibles debe ser un numero entero mayor o igual a cero"
        };
    } else {
        let fecha = fechaAlta;
        if (!fecha) {
            const hoy = new Date();
            fecha = hoy.toISOString().split('T')[0];
        }

        const nuevaHabitacion = {
            id: crypto.randomUUID(),
            nombre: nombre.trim(),
            plazasDisponibles: plazasDisponibles,
            fechaAlta: fecha
        };

        const dbData = await readDB();
        dbData.habitaciones.push(nuevaHabitacion);
        await writeDB(dbData);

        responseBody = nuevaHabitacion;
    }

    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};

export const listarHabitaciones = async (req, res) => {
    let responseObj = null;
    let statusCode = 200;
    let responseBody = {};

    const { disponible } = req.query;
    const dbData = await readDB();
    let habitaciones = dbData.habitaciones;

    if (disponible === 'true') {
        habitaciones = habitaciones.filter(h => h.plazasDisponibles > 0);
    }

    responseBody = habitaciones;
    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};

export const obtenerHabitacionPorId = async (req, res) => {
    let responseObj = null;
    let statusCode = 200;
    let responseBody = {};

    const { id } = req.params;
    const dbData = await readDB();
    const habitacion = dbData.habitaciones.find(h => h.id === id);

    if (habitacion) {
        responseBody = habitacion;
    } else {
        statusCode = 404;
        responseBody = {
            statusCode: 404,
            error: "Habitacion no encontrada"
        };
    }

    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};

export const editarHabitacion = async (req, res) => {
    let responseObj = null;
    let statusCode = 200;
    let responseBody = {};

    const { id } = req.params;
    const { nombre, plazasDisponibles } = req.body;
    const dbData = await readDB();
    const index = dbData.habitaciones.findIndex(h => h.id === id);

    if (index === -1) {
        statusCode = 404;
        responseBody = {
            statusCode: 404,
            error: "Habitacion no encontrada"
        };
    } else {
        const habitacionActual = dbData.habitaciones[index];
        let errorEncontrado = false;

        if (plazasDisponibles !== undefined) {
            if (plazasDisponibles !== habitacionActual.plazasDisponibles && plazasDisponibles !== habitacionActual.plazasDisponibles + 1) {
                errorEncontrado = true;
                statusCode = 400;
                responseBody = {
                    statusCode: 400,
                    error: "plazasDisponibles solo puede permanecer igual o incrementarse en 1 unidad"
                };
            } else {
                habitacionActual.plazasDisponibles = plazasDisponibles;
            }
        }

        if (!errorEncontrado && nombre !== undefined) {
            if (typeof nombre !== 'string' || nombre.trim() === '') {
                errorEncontrado = true;
                statusCode = 400;
                responseBody = {
                    statusCode: 400,
                    error: "El nombre no puede estar vacio"
                };
            } else {
                habitacionActual.nombre = nombre.trim();
            }
        }

        if (!errorEncontrado) {
            dbData.habitaciones[index] = habitacionActual;
            await writeDB(dbData);
            responseBody = habitacionActual;
        }
    }

    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};

export const eliminarHabitacion = async (req, res) => {
    let responseObj = null;
    let statusCode = 200;
    let responseBody = { mensaje: "Habitacion eliminada con exito" };

    const { id } = req.params;
    const dbData = await readDB();
    const index = dbData.habitaciones.findIndex(h => h.id === id);

    if (index === -1) {
        statusCode = 404;
        responseBody = {
            statusCode: 404,
            error: "Habitacion no encontrada"
        };
    } else {
        dbData.habitaciones.splice(index, 1);
        await writeDB(dbData);
    }

    responseObj = res.status(statusCode).json(responseBody);

    return responseObj;
};