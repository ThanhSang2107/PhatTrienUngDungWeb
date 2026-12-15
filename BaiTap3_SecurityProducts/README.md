# Bài Tập 3: Quản Lý Danh Sách Sản Phẩm Bảo Mật (JWT)

- **Sinh viên thực hiện:** Lê Thanh Sáng
- **MSSV:** 1822040960
- **Môn học:** Phát Triển Ứng Dụng Web

## Cấu trúc thư mục

```text
BaiTap3_SecurityProducts/
├── backend/
│   ├── models/products.js       # Mongoose Schema & Model Product (SecureProductsDB)
│   ├── middleware.js            # Hàm xacThuc kiểm tra JWT từ Authorization header
│   ├── seed.js                  # Script nạp 5 sản phẩm mẫu vào SecureProductsDB.products
│   ├── server.js                # Express server (cổng 3000), CORS 5173, /login & /api/products
│   ├── .env.example             # Mẫu cấu hình biến môi trường
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx        # Form đăng nhập, gửi POST /login & lưu token vào localStorage
    │   │   └── ProductList.jsx  # Gọi GET /api/products kèm Bearer token (data, loading, error)
    │   ├── App.jsx              # Điều hướng Đăng nhập / Sản phẩm bảo mật & Đăng xuất
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    └── package.json
```

## API Endpoints

| Phương thức | Đường dẫn | Bảo mật | Mô tả |
|---|---|---|---|
| `POST` | `/login` | Công khai | Nhận `email` (`admin@gmail.com`) và `matKhau` (`123456`), cấp JWT token (sai trả `401`) |
| `GET` | `/api/products` | `xacThuc` (JWT) | Yêu cầu `Authorization: Bearer <token>`; hợp lệ trả danh sách sản phẩm (lỗi trả `401`/`403`) |

## Cách chạy dự án

### 1. Backend (cổng 3000)
```bash
cd backend
npm install
# Tạo file .env từ .env.example và điền PORT=3000, MONGO_URI (database SecureProductsDB)
npm run seed   # (Tuỳ chọn) nạp sẵn 5 sản phẩm mẫu
npm run dev
```

### 2. Frontend (cổng 5173)
```bash
cd frontend
npm install
npm run dev
```
Truy cập trình duyệt tại `http://localhost:5173` và đăng nhập bằng `admin@gmail.com` / `123456`.
