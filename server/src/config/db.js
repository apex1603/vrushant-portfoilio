const mongoose = require('mongoose');

let gridFSBucket;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Initialize GridFSBucket after connection
    const db = conn.connection.db;
    gridFSBucket = new mongoose.mongo.GridFSBucket(db, {
      bucketName: 'videos',
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

const getGridFSBucket = () => {
  if (!gridFSBucket) {
    throw new Error('GridFSBucket not initialized. Connect to DB first.');
  }
  return gridFSBucket;
};

module.exports = { connectDB, getGridFSBucket };
