import app from './server.js';

// Long-running entry point for traditional Node hosting (e.g. Hostinger web apps).
// Vercel imports server.js directly (serverless) and never loads this file.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
