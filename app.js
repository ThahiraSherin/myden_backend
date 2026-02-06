const express = require('express');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/authRoutes');

// Initialize Express app
const app = express();

app.use(cors());
 
app.use(express.json());


// Use routes
app.use('/api/auth', authRoutes);


module.exports = app;