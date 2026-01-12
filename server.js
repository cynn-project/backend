require('dotenv').config();
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/courseRoutes.js');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL;

app.use(cors());
app.use(express.json());

mongoose
  .connect(MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Could not connect to MongoDB:', err.message));

app.get('/', (req, res) => {
  res.send("Course API is running");
});

app.use('/api/courses', courseRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
