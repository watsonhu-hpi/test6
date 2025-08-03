const db = require('../../database/db');

// Get notifications
const getNotifications = async (req, res) => {
  const { username } = req.params;
  try {
    const notifications = await db.all('SELECT * FROM notifications WHERE username = ?', [username]);
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notifications.', error });
  }
};

// Add a notification
const addNotification = async (req, res) => {
  const { username, message } = req.body;
  if (!username || !message) {
    return res.status(400).json({ message: 'Username and message are required.' });
  }

  try {
    await db.run('INSERT INTO notifications (username, message) VALUES (?, ?)', [username, message]);
    res.status(201).json({ message: 'Notification added successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error adding notification.', error });
  }
};

module.exports = { getNotifications, addNotification };