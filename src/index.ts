import dotenv from 'dotenv';
dotenv.config();

import express, { type Application } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import blogRoutes from './routes/blogs.js';
import uploadRoutes from './routes/upload.js';
import authRoutes from './routes/auth.js';



const app: Application = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.use('/api/blogs', blogRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });