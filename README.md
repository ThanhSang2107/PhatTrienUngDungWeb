# Phát Triển Ứng Dụng Web

- **Sinh viên thực hiện:** Lê Thanh Sáng
- **MSSV:** 1822040960

---

## Bài tập 1: Ứng dụng Quản Lý Ghi Chú (`BaiTap1_NoteApp`)

### Cấu trúc thư mục

```text
BaiTap1_NoteApp/
├── BackEnd/
│   ├── models/
│   │   └── Note.js              # Mongoose Schema & Model Note
│   ├── routes/
│   │   └── noteRoutes.js        # RESTful API: GET & POST /api/notes
│   ├── server.js                # Khởi tạo Express và kết nối MongoDB Atlas
│   ├── .env.example             # Mẫu cấu hình biến môi trường
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteApp.jsx      # Component chính (Hooks + Axios)
│   │   │   └── NoteApp.css      # CSS giao diện quản lý ghi chú
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── report/
    ├── BaoCao_BaiTap1_1822040960_LeThanhSang.docx
    └── BaoCao_BaiTap1_1822040960_LeThanhSang.pdf
```

### API Endpoints (Backend)

| Phương thức | Đường dẫn | Mô tả |
|---|---|---|
| `GET` | `/api/notes` | Lấy danh sách toàn bộ ghi chú, sắp xếp theo `createdAt` mới nhất lên đầu |
| `POST` | `/api/notes` | Tạo ghi chú mới từ `req.body` (`title`, `content`, `isPinned`) |

### Hướng dẫn chạy dự án

1. **Khởi chạy Backend:**
   ```bash
   cd BaiTap1_NoteApp/BackEnd
   npm install
   # Tạo file .env dựa trên .env.example và điền MONGO_URI thực tế
   npm run dev
   ```
2. **Khởi chạy Frontend:**
   ```bash
   cd BaiTap1_NoteApp/frontend
   npm install
   npm run dev
   ```
3. Mở trình duyệt tại `http://localhost:5173`.
