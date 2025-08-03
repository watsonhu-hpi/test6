const express = require('express');
const multer = require('multer');
const { uploadFile, getFiles } = require('../controllers/fileController');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// Upload a file
router.post('/upload', upload.single('file'), uploadFile);

// Get all files
router.get('/', getFiles);

module.exports = router;