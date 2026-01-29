const express = require('express');
const router = express.Router();
const { upload, getBucket } = require('../db/mongo');
const mongoose = require('mongoose');

// POST upload file
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({ file: req.file });
});

// GET list of files
router.get('/', async (req, res) => {
  try {
    const bucket = getBucket();
    if (!bucket) return res.status(500).json({ message: 'Database not initialized' });
    
    const files = await bucket.find().toArray();
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET download file
router.get('/download/:filename', async (req, res) => {
  try {
    const bucket = getBucket();
    if (!bucket) return res.status(500).json({ message: 'Database not initialized' });

    const file = await bucket.find({ filename: req.params.filename }).next();
    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const readStream = bucket.openDownloadStreamByName(req.params.filename);
    readStream.pipe(res);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE file
router.delete('/:id', async (req, res) => {
  try {
    const bucket = getBucket();
    if (!bucket) return res.status(500).json({ message: 'Database not initialized' });

    await bucket.delete(new mongoose.Types.ObjectId(req.params.id));
    res.json({ message: 'File deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
