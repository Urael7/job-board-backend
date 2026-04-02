const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not set in .env');
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      family: 4,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    const message =
      error?.message?.includes('Could not connect to any servers')
        ? `MongoDB Atlas unreachable. Check Atlas Network Access (IP whitelist), username/password, and cluster status. Original error: ${error.message}`
        : error.message;

    throw new Error(message);
  }
};

module.exports = connectDB;