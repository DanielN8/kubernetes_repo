'use strict';

const http = require('node:http');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Todo App is running\n');
});

server.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});

// Graceful shutdown: stop accepting new connections before exiting
function shutdown(signal) {
  console.log(`Received ${signal}, shutting down...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
