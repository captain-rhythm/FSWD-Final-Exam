// Section 5: Data Insert into MongoDB
// Student insert API using Express.js, MongoDB and Mongoose

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('./models/Student');

// Load environment variables
dotenv.config();

const app = express();
const PORT = 4000;

// Middleware to read JSON body from Postman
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

// Home route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student insert API is running'
  });
});

// POST API: Insert student data into MongoDB
app.post('/add-student', async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and age are required'
      });
    }

    const newStudent = new Student({
      name,
      email,
      age
    });

    const savedStudent = await newStudent.save();

    res.status(201).json({
      success: true,
      message: 'Student data inserted successfully',
      data: savedStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to insert student data',
      error: error.message
    });
  }
});

// Optional route: Fetch all inserted students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      message: 'Students fetched successfully',
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch students',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Application is running on http://localhost:${PORT}`);
});
