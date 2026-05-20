// Section 4: MongoDB Integration
// Express.js + MongoDB connection using Mongoose

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());

// MongoDB connection URL
// Database name: studentDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

// Connect MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });

// Basic route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'MongoDB integration server is running'
  });
});

app.listen(PORT, () => {
  console.log(`Application is running on http://localhost:${PORT}`);
});
