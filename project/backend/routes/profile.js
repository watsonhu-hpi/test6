const express = require('express');
const multer = require('multer');
const { updateProfile, getProfile } = require('../controllers/profileController');

const router = express.Router();

// Configure multer for profile picture uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/profile_pictures/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// Update user profile
router.put('/update', upload.single('profilePicture'), updateProfile);

// Get user profile
router.get('/:username', getProfile);

module.exports = router;