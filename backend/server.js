// Minimal API using only Node.js built-ins (learning starter)
const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') return res.end(JSON.stringify({ status: 'ok' }));
  if (req.url === '/api/hello') return res.end(JSON.stringify({ message: 'Hello from the Dockerized API!' }));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'not found' }));
});
server.listen(port, () => console.log(`API listening on ${port}`));
