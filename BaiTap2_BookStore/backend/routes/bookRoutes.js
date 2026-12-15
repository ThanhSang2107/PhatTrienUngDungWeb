const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// [GET] /api/books - Lấy danh sách tất cả các cuốn sách
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// [POST] /api/books - Thêm mới một cuốn sách từ req.body
router.post('/', async (req, res) => {
  try {
    const { title, author, price, isPublished } = req.body;

    if (price === undefined || price === '' || Number.isNaN(Number(price))) {
      return res.status(400).json({ message: 'Giá sách phải là một số hợp lệ.' });
    }

    const newBook = new Book({
      title,
      author,
      price: Number(price),
      isPublished,
    });

    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// [PATCH] /api/books/:id - Cập nhật trạng thái xuất bản (isPublished)
router.patch('/:id', async (req, res) => {
  try {
    const { isPublished } = req.body;

    if (typeof isPublished !== 'boolean') {
      return res
        .status(400)
        .json({ message: 'Trạng thái isPublished phải là kiểu Boolean.' });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { isPublished },
      { returnDocument: 'after', runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: 'Không tìm thấy cuốn sách này.' });
    }

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;