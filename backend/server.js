const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('dns');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from the frontend (local dev, Vercel, Netlify, or CLIENT_URL env var)
const configuredOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((url) => url.trim().replace(/\/+$/, '')) // Remove trailing slash if present
  .filter(Boolean);

const defaultOrigins = [
  'http://localhost:5173',
  'https://minisocial-media-app-durgesh-2dda.vercel.app',
  'https://minisocial-media-app.vercel.app',
];

const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server / Postman / health-check requests with no Origin header
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.has(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Parse JSON bodies (5mb limit supports compressed base64 image uploads)
app.use(express.json({ limit: '5mb' }));

// Simple health-check route
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Mini Social Post API is running' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Connect to MongoDB and start server
async function startServer() {
  const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

  if (!mongoUri) {
    console.error('Missing MONGO_URI in .env file');
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error('Missing JWT_SECRET in .env file');
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB...');
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
    } catch (firstError) {
      // On some Windows networks, Node's default DNS blocks mongodb+srv SRV lookups.
      // Retry once using public DNS servers (Google / Cloudflare).
      if (firstError.message && firstError.message.includes('querySrv')) {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
      } else {
        throw firstError;
      }
    }
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

startServer();
