require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// 1) MIDDLEWARES
app.use(cors());
app.use(express.json());

// 2) ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// 3) ERROR HANDLING (Basic)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        status: 'error',
        message: err.message || 'Something went wrong!'
    });
});

// 4) DATABASE CONNECTION
const DB = process.env.MONGO_URI;
mongoose.connect(DB)
    .then(() => console.log('✅ MongoDB Connected successfully!'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// 5) START SERVER
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`🚀 Server running on Port ${port}`);
});
