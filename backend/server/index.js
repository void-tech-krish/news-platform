const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
// Note: In Spring Boot, AuthController has @RequestMapping("/auth")
app.use('/auth', authRoutes);

// Note: In Spring Boot, ArticleController has @RequestMapping("/api/articles")
app.use('/api/articles', articleRoutes);

// Start Server
const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
