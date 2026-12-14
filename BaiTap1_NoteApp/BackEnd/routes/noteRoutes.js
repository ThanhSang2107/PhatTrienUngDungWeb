const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// GET /api/notes - Lấy toàn bộ ghi chú, sắp xếp mới nhất lên đầu
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/notes - Tạo một ghi chú mới từ req.body
router.post('/', async (req, res) => {
  try {
    const { title, content, isPinned } = req.body;

    const newNote = new Note({
      title,
      content,
      isPinned,
    });

    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;