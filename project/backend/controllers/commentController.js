const db = require('../../database/db');

// Submit a comment
const submitComment = async (req, res) => {
  const { username, comment } = req.body;
  if (!username || !comment) {
    return res.status(400).json({ message: 'Username and comment are required.' });
  }

  try {
    await db.run('INSERT INTO comments (username, comment) VALUES (?, ?)', [username, comment]);
    res.status(201).json({ message: 'Comment submitted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting comment.', error });
  }
};

// Get all comments
const getComments = async (req, res) => {
  try {
    const comments = await db.all('SELECT * FROM comments');
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching comments.', error });
  }
};

module.exports = { submitComment, getComments };