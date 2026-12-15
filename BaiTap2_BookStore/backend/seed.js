require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const sampleBooks = [
  {
    title: 'Lập Trình Web Với Node.js và Express',
    author: 'Nguyễn Bé Năm',
    price: 150000,
    isPublished: true,
  },
  {
    title: 'ReactJS Thực Chiến Từ Cơ Bản Đến Nâng Cao',
    author: 'Lê Thanh Sáng v2',
    price: 185000,
    // Không truyền isPublished để kiểm chứng mặc định true
  },
  {
    title: 'Thiết Kế Cơ Sở Dữ Liệu Với MongoDB',
    author: 'Lê Thanh Sáng',
    price: 130000,
    isPublished: true,
  },
  {
    title: 'Kiến Trúc RESTful API Hiện Đại',
    author: 'Lê Thanh Sáng V3',
    price: 165000,
    isPublished: false,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Kết nối MongoDB Atlas (BookStoreDB) thành công!');

    await Book.deleteMany({});

    const insertedBooks = await Book.insertMany(sampleBooks);
    console.log(`Đã thêm thành công ${insertedBooks.length} cuốn sách mẫu:`);
    insertedBooks.forEach((book, index) => {
      console.log(
        `${index + 1}. ${book.title} - ${book.author} - ${book.price} VNĐ (isPublished: ${book.isPublished})`
      );
    });
  } catch (error) {
    console.error('Lỗi khi chạy script seed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();