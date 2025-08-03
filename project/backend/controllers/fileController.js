const fs = require('fs');
const path = require('path');
const db = require('../../database/db');

// Upload a file
const uploadFile = async (req, res) => {
  const { originalname, filename } = req.file;
  if (!originalname || !filename) {
    return res.status(400).json({ message: 'File upload failed.' });
  }

  try {
    await db.run('INSERT INTO files (originalname, filename) VALUES (?, ?)', [originalname, filename]);
    res.status(201).json({ message: 'File uploaded successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading file.', error });
  }
};

// Get all files
const getFiles = async (req, res) => {
  try {
    const files = await db.all('SELECT * FROM files');
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching files.', error });
  }
};

module.exports = { uploadFile, getFiles };