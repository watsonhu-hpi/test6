const express = require('express');
const Comment = require('../models/Comment');
const router = express.Router();

// Submit a comment
router.post('/', async (req, res) => {
  const { userId, content } = req.body;
  try {
    const comment = new Comment({ userId, content });
    await comment.save();
    res.status(201).json({ message: 'Comment submitted successfully', comment });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all comments
router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find().populate('userId', 'username');
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;