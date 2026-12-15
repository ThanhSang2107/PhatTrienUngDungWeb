# Bài Tập 2: Ứng Dụng Quản Lý Sách (Book Store)

- **Sinh viên thực hiện:** Lê Thanh Sáng
- **MSSV:** 1822040960
- **Môn học:** Phát Triển Ứng Dụng Web

## Cấu trúc thư mục

```text
BaiTap2_BookStore/
├── backend/
│   ├── models/Book.js           # Mongoose Schema & Model Book (BookStoreDB)
│   ├── routes/bookRoutes.js     # API GET, POST /api/books & PATCH /api/books/:id
│   ├── seed.js                  # Script thêm dữ liệu sách mẫu vào BookStoreDB.books
│   ├── server.js                # Express server & kết nối MongoDB Atlas (cổng 5000)
│   ├── .env.example             # Mẫu cấu hình biến môi trường
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── BookStore.jsx    # Form thêm sách, bảng hiển thị & đổi trạng thái xuất bản
    │   │   └── BookStore.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    └── package.json
```

## API Endpoints

| Phương thức | Đường dẫn | Mô tả |
|---|---|---|
| `GET` | `/api/books` | Lấy danh sách toàn bộ sách trong `BookStoreDB.books` |
| `POST` | `/api/books` | Thêm sách mới (`title`, `author`, `price`; `isPublished` mặc định `true`) |
| `PATCH` | `/api/books/:id` | Cập nhật trạng thái xuất bản (`isPublished`) của một cuốn sách |

## Cách chạy dự án

### 1. Backend
```bash
cd backend
npm install
# Tạo file .env từ .env.example và điền PORT=5000, MONGO_URI (database BookStoreDB)
npm run seed   # (Tuỳ chọn) nạp sẵn dữ liệu sách mẫu
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Truy cập trình duyệt tại `http://localhost:5173`.
