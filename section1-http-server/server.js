// Section 1: Basic Node.js HTTP Server
// Course: Full Stack Web Development

const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  if (req.url === '/') {
    res.end('Welcome to Node.js Server');
  } else if (req.url === '/about') {
    res.end('About Page');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Page Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Node.js HTTP server is running on http://localhost:${PORT}`);
});
