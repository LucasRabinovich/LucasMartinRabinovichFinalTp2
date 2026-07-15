import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import habitacionRoutes from './routes/habitacionRoutes.js';
import pokemonRoutes from './routes/pokemonRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/habitaciones', habitacionRoutes);
app.use('/api/v1/pokemon', pokemonRoutes);

const startServer = async () => {
    let serverStarted = false;
    
    if (process.env.DB_PROVIDER === 'mongo') {
        await connectDB();
    }
    
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
    
    serverStarted = true;
    
    return serverStarted;
};

startServer();