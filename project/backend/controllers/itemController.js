const db = require('../../database/db');

// Get all items
const getItems = async (req, res) => {
  try {
    const items = await db.all('SELECT * FROM items');
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching items.', error });
  }
};

// Add a new item
const addItem = async (req, res) => {
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).json({ message: 'Name and description are required.' });
  }

  try {
    await db.run('INSERT INTO items (name, description) VALUES (?, ?)', [name, description]);
    res.status(201).json({ message: 'Item added successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error adding item.', error });
  }
};

// Update an item
const updateItem = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).json({ message: 'Name and description are required.' });
  }

  try {
    await db.run('UPDATE items SET name = ?, description = ? WHERE id = ?', [name, description, id]);
    res.status(200).json({ message: 'Item updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating item.', error });
  }
};

// Delete an item
const deleteItem = async (req, res) => {
  const { id } = req.params;
  try {
    await db.run('DELETE FROM items WHERE id = ?', [id]);
    res.status(200).json({ message: 'Item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting item.', error });
  }
};

module.exports = { getItems, addItem, updateItem, deleteItem };