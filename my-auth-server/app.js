require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// middleware
app.use(express.json());

// routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// basic health route
app.get('/', (req, res) => res.json({ ok: true, msg: 'Auth server running' }));

const PORT = process.env.PORT || 5000;

async function start() {
  try {
   await mongoose.connect(process.env.MONGO_URI);

    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
