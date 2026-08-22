const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Load configuration keys
dotenv.config();

const app = express();

// Connect to MongoDB Database
connectDB();

// Middleware 
app.use(cors());
app.use(express.json());

// Serve uploaded image files publicly so the frontend can display them
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 🔌 Connect your newly created routes folders
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

// Simple connection check
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
