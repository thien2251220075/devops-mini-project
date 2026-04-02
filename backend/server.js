const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- Model Item ---
const itemSchema = new mongoose.Schema({
  name: String,
  quantity: Number
});
const Item = mongoose.model('Item', itemSchema);

// --- Routes ---
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

app.get('/about', (req, res) => {
  res.json({
    name: "Võ Minh Thiện",
    studentId: "2251220075",
    class: "22CT4"
  });
});

app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const newItem = new Item(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Connect MongoDB with retry ---
const connectWithRetry = () => {
  mongoose.connect(process.env.DB_URL)
    .then(() => {
      console.log("MongoDB connected");
      app.listen(process.env.PORT || 5000, () => {
        console.log("Backend running on port " + (process.env.PORT || 5000));
      });
    })
    .catch(err => {
      console.error("MongoDB connection failed, retrying in 5s...", err.message);
      setTimeout(connectWithRetry, 5000); // Retry every 5s
    });
};

connectWithRetry();