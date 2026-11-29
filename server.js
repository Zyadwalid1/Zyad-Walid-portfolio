// Hostinger web app entry: boots the Express server entry (ESM) from the repo root.
// Vercel imports server/server.js directly (serverless) and never loads this file.
import('./server/start.js').catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
