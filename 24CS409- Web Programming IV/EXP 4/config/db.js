import mongoose from 'mongoose';

/**
 * Connects to the "booknest" database in MongoDB Atlas using process.env.MONGO_URI.
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI || mongoURI === 'your_mongodb_connection_string') {
    throw new Error(
      'MONGO_URI is not configured in .env. Please add your MongoDB Atlas connection string.'
    );
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      dbName: 'booknest',
    });
    console.log(
      `[Database] Connected to MongoDB (${conn.connection.host}) | Database: ${conn.connection.name}`
    );
    return conn;
  } catch (error) {
    console.error(`[Database] MongoDB connection error: ${error.message}`);
    throw error;
  }
};

export default connectDB;
