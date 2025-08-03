const express = require('express');
const { submitComment, getComments } = require('../controllers/commentController');

const router = express.Router();

// Submit a comment
router.post('/submit', submitComment);

// Get all comments
router.get('/', getComments);

module.exports = router;