const db = require('../../database/db');

// Search items
const searchItems = async (req, res) => {
  const { query } = req.query;
  try {
    const items = await db.all('SELECT * FROM items WHERE name LIKE ? OR description LIKE ?', [`%${query}%`, `%${query}%`]);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error searching items.', error });
  }
};

// Search comments
const searchComments = async (req, res) => {
  const { query } = req.query;
  try {
    const comments = await db.all('SELECT * FROM comments WHERE comment LIKE ?', [`%${query}%`]);
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Error searching comments.', error });
  }
};

// Search files
const searchFiles = async (req, res) => {
  const { query } = req.query;
  try {
    const files = await db.all('SELECT * FROM files WHERE originalname LIKE ?', [`%${query}%`]);
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ message: 'Error searching files.', error });
  }
};

module.exports = { searchItems, searchComments, searchFiles };