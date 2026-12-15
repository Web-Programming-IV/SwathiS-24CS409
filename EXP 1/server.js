// Import required packages for the Node.js + Express backend
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Load environment variables from .env into process.env
dotenv.config();

// Initialize the Express application
const app = express();

// Middleware: allow requests from the React frontend and parse JSON bodies
app.use(cors());
app.use(express.json());

// Read port and MongoDB connection string from environment variables (5002 alongside EXP 4 & EXP 2)
const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI;

/**
 * Connects to MongoDB Atlas using Mongoose.
 * If MONGO_URI is not configured yet, logs a helpful message without crashing
 * so the introductory /api/status endpoint can still be tested.
 */
async function connectDB() {
  if (!MONGO_URI) {
    console.warn(
      '[Database] MONGO_URI is not set in .env. Skipping MongoDB Atlas connection for now.'
    );
    return;
  }

  try {
    const conn = await mongoose.connect(MONGO_URI, { dbName: 'booknest' });
    console.log(`[Database] Connected to MongoDB Atlas: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database] MongoDB connection error: ${error.message}`);
  }
}

// Initiate the database connection
connectDB();

/**
 * @route   GET /api/status
 * @desc    Confirm that the BookNest Express server is running and report DB status
 */
app.get('/api/status', (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(200).json({
    success: true,
    project: 'BookNest - Student Book Marketplace',
    message: 'BookNest Express server is running!',
    databaseStatus: dbStates[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString(),
  });
});

// Root route for quick verification
app.get('/', (req, res) => {
  res.send('BookNest Backend Server is running. Visit /api/status for JSON status.');
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`[Server] BookNest server running at http://localhost:${PORT}`);
  console.log(`[Server] Status endpoint: http://localhost:${PORT}/api/status`);
});
