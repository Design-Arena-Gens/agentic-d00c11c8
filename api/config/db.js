const mongoose = require('mongoose');

let cachedConnection = null;

async function connectDB() {
  if (cachedConnection) {
    return cachedConnection;
  }

  const uri =
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/elite-electronics';
  const dbName = process.env.MONGODB_DB || 'elite-electronics';

  if (mongoose.connection.readyState >= 1) {
    cachedConnection = mongoose.connection;
    return cachedConnection;
  }

  mongoose.set('strictQuery', false);

  cachedConnection = await mongoose.connect(uri, {
    dbName,
    autoIndex: true
  });

  return cachedConnection;
}

module.exports = connectDB;
