require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { xacThuc, JWT_SECRET } = require('./middleware');
const Product = require('./models/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình CORS cho phép React (port 5173) truy cập Server (port 3000)
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

// Đọc body dạng JSON
app.use(express.json());

// [POST] /login - Đăng nhập và cấp phát JWT token
app.post('/login', (req, res) => {
  const { email, matKhau } = req.body;

  if (email === 'admin@gmail.com' && matKhau === '123456') {
    const token = jwt.sign(
      { email, role: 'admin' },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      message: 'Đăng nhập thành công!',
      token,
      user: { email },
    });
  }

  return res.status(401).json({
    message: 'Sai email hoặc mật khẩu.',
  });
});

// [GET] /api/products - Route bảo vệ bởi middleware xacThuc, đọc từ MongoDB Atlas
app.get('/api/products', xacThuc, async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Kết nối MongoDB Atlas (SecureProductsDB) rồi mở cổng 3000
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Kết nối MongoDB Atlas (SecureProductsDB) thành công!');
    app.listen(PORT, () => {
      console.log(`Server bảo mật đang chạy tại http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err.message);
  });