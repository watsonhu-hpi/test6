const express = require('express');
const { getNotifications, addNotification } = require('../controllers/notificationController');

const router = express.Router();

// Get notifications
router.get('/:username', getNotifications);

// Add a notification
router.post('/add', addNotification);

module.exports = router;