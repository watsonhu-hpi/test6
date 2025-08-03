const express = require('express');
const { searchItems, searchComments, searchFiles } = require('../controllers/searchController');

const router = express.Router();

// Search items
router.get('/items', searchItems);

// Search comments
router.get('/comments', searchComments);

// Search files
router.get('/files', searchFiles);

module.exports = router;