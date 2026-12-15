const mongoose = require('mongoose');

/**
 * Connects the Express application to the "booknest" database in MongoDB Atlas
 * using the connection string stored in process.env.MONGO_URI.
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  // Ensure a valid MongoDB connection string is configured before connecting
  if (!mongoURI || mongoURI === 'your_mongodb_connection_string') {
    throw new Error(
      'MONGO_URI is not configured in .env. Please add your MongoDB Atlas connection string.'
    );
  }

  try {
    // Connect to MongoDB and explicitly target the "booknest" database
    const conn = await mongoose.connect(mongoURI, {
      dbName: 'booknest',
    });

    console.log(
      `[Database] Connected successfully to MongoDB (${conn.connection.host}) | Database: ${conn.connection.name}`
    );
    return conn;
  } catch (error) {
    console.error(`[Database] MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
