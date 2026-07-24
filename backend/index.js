import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import leadRoutes from './routes/leadRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// CORS configuration - allow development and production URLs
const allowedOrigins = [
  'http://localhost:5173', // Local Vite
  'http://localhost:3000', // Alternative React port
  'https://leaddesk-mini.vercel.app', // Example deployed frontend
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'), false);
  },
  credentials: true,
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check / welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the LeadDesk Mini API Server',
    status: 'Healthy',
    timestamp: new Date().toISOString(),
  });
});

// Register Lead routes under /api
app.use('/api', leadRoutes);

// 404 Route handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found.',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Express Error Boundary caught:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
