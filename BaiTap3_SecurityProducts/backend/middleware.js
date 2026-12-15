const jwt = require('jsonwebtoken');

const JWT_SECRET = 'LeThanhSang_Security_jwt_secret_key_2026';

// Middleware phân quyền kiểm tra JWT từ header Authorization
function xacThuc(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Truy cập bị từ chối: Chưa đăng nhập hoặc thiếu token xác thực.',
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token || token === 'null' || token === 'undefined') {
    return res.status(401).json({
      message: 'Truy cập bị từ chối: Token trống.',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      message: 'Token không hợp lệ hoặc đã hết hạn.',
    });
  }
}

module.exports = { xacThuc, JWT_SECRET };