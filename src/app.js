const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files for uploaded thumbnails
app.use('/public', express.static(path.join(__dirname, '../public')));

// Setup API routes
const newsRoutes = require('./routes/news.routes');
app.use('/api/news', newsRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Terjadi kesalahan pada server' });
});

module.exports = app;
