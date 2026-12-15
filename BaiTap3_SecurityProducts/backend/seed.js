require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/products');

const sampleProducts = [
  { name: 'Bút bi Thiên Long TL-027', price: 5000, category: 'Bút viết', stock: 120 },
  { name: 'Vở kẻ ngang 200 trang Campus', price: 18000, category: 'Tập vở', stock: 85 },
  { name: 'Thước kẻ nhựa trong 30cm', price: 12000, category: 'Dụng cụ đo', stock: 60 },
  { name: 'Bút chì gỗ 2B Staedtler', price: 8000, category: 'Bút viết', stock: 95 },
  { name: 'Gôm tẩy chì Pentel', price: 10000, category: 'Phụ kiện học tập', stock: 110 },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Kết nối MongoDB Atlas (SecureProductsDB) thành công!');

    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Đã thêm thành công ${inserted.length} sản phẩm mẫu vào SecureProductsDB.products.`);
  } catch (error) {
    console.error('Lỗi khi chạy seed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();