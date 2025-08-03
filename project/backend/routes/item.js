const express = require('express');
const Item = require('../models/Item');
const router = express.Router();

// Create an item
router.post('/', async (req, res) => {
  const { name, description, price } = req.body;
  try {
    const item = new Item({ name, description, price });
    await item.save();
    res.status(201).json({ message: 'Item created successfully', item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update an item
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, price } = req.body;
  try {
    const item = await Item.findByIdAndUpdate(
      id,
      { name, description, price, updatedAt: Date.now() },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.status(200).json({ message: 'Item updated successfully', item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete an item
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const item = await Item.findByIdAndDelete(id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;