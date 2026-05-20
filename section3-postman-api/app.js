// Section 3: Postman API Testing
// Dummy JSON data API using Express.js

const express = require('express');

const app = express();
const PORT = 5000;

// Middleware to read JSON body from Postman
app.use(express.json());

// Dummy student data
let students = [
  { id: 1, name: 'Rahim', email: 'rahim@gmail.com', age: 22 },
  { id: 2, name: 'Karim', email: 'karim@gmail.com', age: 23 }
];

// GET: Fetch all students
app.get('/students', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'All students fetched successfully',
    data: students
  });
});

// POST: Add a new student
app.post('/students', (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and age are required'
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    email,
    age
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student added successfully',
    data: newStudent
  });
});

// PUT: Update a student using id from request body
app.put('/students', (req, res) => {
  const { id, name, email, age } = req.body;

  const student = students.find((item) => item.id === Number(id));

  if (!student) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  student.name = name || student.name;
  student.email = email || student.email;
  student.age = age || student.age;

  res.status(200).json({
    success: true,
    message: 'Student updated successfully',
    data: student
  });
});

// DELETE: Delete a student using id from request body
app.delete('/students', (req, res) => {
  const { id } = req.body;

  const studentExists = students.some((item) => item.id === Number(id));

  if (!studentExists) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  students = students.filter((item) => item.id !== Number(id));

  res.status(200).json({
    success: true,
    message: 'Student deleted successfully',
    data: students
  });
});

app.listen(PORT, () => {
  console.log(`Postman API testing server is running on http://localhost:${PORT}`);
});
