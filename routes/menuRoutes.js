const express = require('express');
const multer = require('multer');
const path = require('path');
const FoodItem = require('../models/foodItem');
const router = express.Router();

// Setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET all food items
router.get('/', async (req, res) => {
  try {
    const menu = await FoodItem.find();
    res.json(menu);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve menu' });
  }
});

// POST to add a new food item
router.post('/', upload.single('image'), async (req, res) => {
  const { name, description, price } = req.body;
  const imageUrl = req.file ? `/images/${req.file.filename}` : null;

  const newFoodItem = new FoodItem({ name, description, price, imageUrl });
  try {
    await newFoodItem.save();
    res.status(201).json({ message: 'Food item added successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add food item' });
  }
});

module.exports = router;
