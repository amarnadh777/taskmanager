const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
// Middleware
app.use(express.json());
app.use(cors());
const connectDB = require('./config/db');
connectDB();
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);



// Connect to MongoDB
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});