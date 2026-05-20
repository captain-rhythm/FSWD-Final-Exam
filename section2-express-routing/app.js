// Section 2: Express Routing
// Course: Full Stack Web Development

const express = require('express');

const app = express();
const PORT = 5000;

// Home route
app.get('/', (req, res) => {
  res.send('Home Page');
});

// Contact route
app.get('/contact', (req, res) => {
  res.send('Contact Page');
});

// Services route
app.get('/services', (req, res) => {
  res.send('Services Page');
});

// 404 route
app.use((req, res) => {
  res.status(404).send('404 Page Not Found');
});

app.listen(PORT, () => {
  console.log(`Express server is running on http://localhost:${PORT}`);
});
