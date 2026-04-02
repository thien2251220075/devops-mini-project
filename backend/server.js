<<<<<<< HEAD
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

// connect DB
mongoose.connect(process.env.DB_URL)
.then(() => console.log("DB connected"))
.catch(err => console.log(err));

// Model
const User = mongoose.model("User", {
  name: String
});

// API GET
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// API POST
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
=======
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
>>>>>>> f2fc5cf (Initial commit)
