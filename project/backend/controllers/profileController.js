const db = require('../../database/db');

// Update user profile
const updateProfile = async (req, res) => {
  const { username, email, bio } = req.body;
  const profilePicture = req.file ? req.file.filename : null;

  if (!username) {
    return res.status(400).json({ message: 'Username is required.' });
  }

  try {
    const existingUser = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await db.run(
      'UPDATE users SET email = ?, bio = ?, profilePicture = ? WHERE username = ?',
      [email, bio, profilePicture, username]
    );

    res.status(200).json({ message: 'Profile updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile.', error });
  }
};

// Get user profile
const getProfile = async (req, res) => {
  const { username } = req.params;

  try {
    const user = await db.get('SELECT username, email, bio, profilePicture FROM users WHERE username = ?', [username]);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile.', error });
  }
};

module.exports = { updateProfile, getProfile };