import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS with credentials so HttpOnly cookies work across all BookNest experiments
const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5171',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Parse JSON request bodies and cookies
app.use(express.json());
app.use(cookieParser());

// Health check route
app.get('/api/status', (_req, res) => {
  res.status(200).json({
    success: true,
    project: 'BookNest',
    message: 'BookNest Authentication Server is running!',
  });
});

// Mount authentication routes
app.use('/api/auth', authRoutes);

// Handle malformed JSON request bodies cleanly
app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format in request body.',
    });
  }
  return next(err);
});

// Start Express server only after connecting to MongoDB and validating JWT_SECRET
const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'your_secret_key') {
      throw new Error(
        'JWT_SECRET is not configured in .env. Please add a secure secret key.'
      );
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`[Server] BookNest Auth API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(`[Server] Startup failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();
