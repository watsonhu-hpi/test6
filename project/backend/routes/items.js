const express = require('express');
const { getItems, addItem, updateItem, deleteItem } = require('../controllers/itemController');

const router = express.Router();

// Get all items
router.get('/', getItems);

// Add a new item
router.post('/add', addItem);

// Update an item
router.put('/update/:id', updateItem);

// Delete an item
router.delete('/delete/:id', deleteItem);

module.exports = router;