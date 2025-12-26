import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDB } from './config/db';
import recipeRoutes from './routes/recipeRoutes';
import authRoutes from './routes/authRoutes';
import { seedIngredients } from './controllers/recipeController';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', recipeRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('AI Recipe Generator API is running');
});

// Start Server
const startServer = async () => {
  await initDB();
  await seedIngredients();
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

startServer();
