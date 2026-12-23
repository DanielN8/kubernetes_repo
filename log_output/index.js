'use strict';

const crypto = require('node:crypto');

const randomId = crypto.randomUUID();
const INTERVAL_MS = 5000;

function logStatus() {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp}: ${randomId}`);
}

// Log immediately on startup, then every 5 seconds
logStatus();
const timer = setInterval(logStatus, INTERVAL_MS);

// Graceful shutdown: Kubernetes sends SIGTERM before killing a Pod
function shutdown(signal) {
  console.log(`Received ${signal}, shutting down...`);
  clearInterval(timer);
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
