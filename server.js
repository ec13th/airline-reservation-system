const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/airlines', require('./routes/airlines'));
app.use('/api/airports', require('./routes/airports'));
app.use('/api/aircraft', require('./routes/aircraft'));
app.use('/api/passengers', require('./routes/passengers'));
app.use('/api/flights', require('./routes/flights'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Test DB and Start Server
const pool = require('./database/db');
app.listen(PORT, async () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
