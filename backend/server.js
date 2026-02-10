import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import courseRoutes from './routes/courseRoutes.js';
import authRoutes from './routes/authRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

dotenv.config();

const mongoUser = process.env.MONGO_USER;
const mongoPass = process.env.MONGO_PASS;
const mongoCluster = process.env.MONGO_CLUSTER;
const mongoDB = process.env.MONGO_DB;
const mongoOptions = process.env.MONGO_OPTIONS;

const uri = `mongodb+srv://${mongoUser}:${mongoPass}@${mongoCluster}/${mongoDB}${mongoOptions}`;

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/auth', authRoutes);



mongoose.connect(uri)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(5000, () => console.log('Server running on port 5000'));
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
    });
