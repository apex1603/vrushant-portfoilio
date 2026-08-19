require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const { seedAdmin } = require('./utils/seed');

// Route imports
const adminRoutes = require('./routes/admin');
const videoRoutes = require('./routes/videos');
const categoryRoutes = require('./routes/categories');
const skillRoutes = require('./routes/skills');
const profileRoutes = require('./routes/profile');

const app = express();

// ── CORS ─────────────────────────────────────────────────────────────────────
// Allowed origins: local dev + Vercel production frontend.
// Add more origins to this array if you deploy elsewhere.
const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'https://vrushant-portfoilio.vercel.app',
];

const corsOptions = {
  origin: (incomingOrigin, callback) => {
    // Allow server-to-server requests (no Origin header) and listed origins
    if (!incomingOrigin || ALLOWED_ORIGINS.includes(incomingOrigin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: origin '${incomingOrigin}' not allowed`));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200, // some browsers (IE11) choke on 204
};

// Handle preflight OPTIONS requests for every route
app.options('*', cors(corsOptions));

// Apply CORS to all routes
app.use(cors(corsOptions));

// Body parsers — increase limit for base64 thumbnails
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/admin', adminRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/profile', profileRoutes);

// Health check
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

// ── Global error handler ──────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  });
});

// ── Boot ──────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  await seedAdmin();          // create default admin if none exists
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();
