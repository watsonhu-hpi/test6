const express = require('express');
const multer = require('multer');
const path = require('path');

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

// File upload endpoint
router.post('/', upload.single('file'), (req, res) => {
  try {
    res.status(201).json({ message: 'File uploaded successfully', file: req.file });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;