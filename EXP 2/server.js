// Load environment variables from .env before anything else
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Initialize the Express application
const app = express();

// Enable Cross-Origin Resource Sharing (CORS) across all BookNest experiments
app.use(
  cors({
    origin: [
      'http://localhost:5171',
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
    ],
    credentials: true,
  })
);

// Enable parsing of incoming JSON request bodies (supports base64 book cover images from EXP 5)
app.use(express.json({ limit: '10mb' }));

// Basic root endpoint confirming BookNest REST API is available
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    project: 'BookNest - Student Book Marketplace',
    message: 'Welcome to the BookNest Books REST API (Experiment 2).',
    endpoints: {
      getAllBooks: 'GET /api/books',
      getBookById: 'GET /api/books/:id',
      createBook: 'POST /api/books',
      updateBook: 'PUT /api/books/:id',
      deleteBook: 'DELETE /api/books/:id',
    },
  });
});

// Register Book REST API routes
app.use('/api/books', bookRoutes);

// Register 404 Not Found and centralized error-handling middleware
app.use(notFound);
app.use(errorHandler);

// Configure server port from environment variables (5001 so it runs alongside EXP 4 on 5000)
const PORT = process.env.PORT || 5001;

/**
 * Connects to MongoDB first, and starts the Express server
 * only after a successful database connection.
 */
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`[Server] BookNest REST API server running on http://localhost:${PORT}`);
      console.log(`[Server] Books endpoint available at http://localhost:${PORT}/api/books`);
    });
  } catch (error) {
    console.error(`[Server] Startup aborted because database connection failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();
