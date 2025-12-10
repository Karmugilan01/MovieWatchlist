import express from 'express';
import {config} from 'dotenv';


//import Routes 
import movieRoutes from './routes/movieRoutes.js';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';

config();
connectDB();

const app = express();


//use movieRoutes
app.use('/movies', movieRoutes);
app.use('/auth', authRoutes);

const PORT = 4001;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});