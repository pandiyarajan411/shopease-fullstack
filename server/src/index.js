const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Allow React frontend to communicate with backend
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Middleware to read JSON data
app.use(express.json());

// Health Check API
app.get('/api/health', (req, res) => {
    res.json({
        ok: true
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`ShopEase server running on port ${PORT}`);
});