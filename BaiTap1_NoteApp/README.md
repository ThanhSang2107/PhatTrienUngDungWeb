# Bài Tập 1: Ứng Dụng Quản Lý Ghi Chú (Note App)

- **Sinh viên thực hiện:** Lê Thanh Sáng
- **MSSV:** 1822040960
- **Môn học:** Phát Triển Ứng Dụng Web

## Cấu trúc thư mục

```text
BaiTap1_NoteApp/
├── BackEnd/
│   ├── models/Note.js           # Mongoose Schema & Model Note
│   ├── routes/noteRoutes.js     # API GET & POST /api/notes
│   ├── server.js                # Express server & kết nối MongoDB Atlas (cổng 5000)
│   ├── .env.example             # Mẫu cấu hình biến môi trường
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── NoteApp.jsx      # Component chính (Hooks + Axios)
    │   │   └── NoteApp.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    └── package.json
```

## API Endpoints

| Phương thức | Đường dẫn | Mô tả |
|---|---|---|
| `GET` | `/api/notes` | Lấy toàn bộ ghi chú, sắp xếp theo `createdAt` mới nhất lên đầu |
| `POST` | `/api/notes` | Tạo mới ghi chú (`title`, `content`, `isPinned`) |

## Cách chạy dự án

### 1. Backend
```bash
cd BackEnd
npm install
# Tạo file .env từ .env.example và điền PORT=5000, MONGO_URI (database noteapp)
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Truy cập trình duyệt tại `http://localhost:5173`.
