require("dotenv").config();
const mongoose = require("mongoose");

// The connection string is read from the .env file, never written in the code.
const connectDB = () => {
  if (!process.env.MONGODB_URI) {
    return Promise.reject(new Error("MONGODB_URI is missing. Add it to your .env file."));
  }
  return mongoose.connect(process.env.MONGODB_URI);
};

module.exports = connectDB;
