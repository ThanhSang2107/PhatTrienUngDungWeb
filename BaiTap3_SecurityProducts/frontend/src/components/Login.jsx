import { useState } from 'react';
import axios from 'axios';

const LOGIN_URL = 'http://localhost:3000/login';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(LOGIN_URL, {
        email: email.trim(),
        matKhau,
      });

      const { token, user } = response.data;

      // Lưu JWT token vào localStorage khi đăng nhập thành công
      localStorage.setItem('token', token);
      localStorage.setItem('userEmail', user?.email || email.trim());

      onLoginSuccess(token, user?.email || email.trim());
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Không thể kết nối máy chủ. Hãy kiểm tra Backend tại cổng 3000.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel login-panel" aria-labelledby="login-heading">
      <h2 id="login-heading" className="panel-title">
        Đăng nhập hệ thống
      </h2>
      <p className="panel-desc">
        Sử dụng tài khoản quản trị để lấy JWT token truy cập danh sách sản phẩm.
      </p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email" className="form-label">
            Email
          </label>
          <input
            id="login-email"
            className="form-input"
            type="email"
            placeholder="admin@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="login-password" className="form-label">
            Mật khẩu
          </label>
          <input
            id="login-password"
            className="form-input"
            type="password"
            placeholder="Nhập mật khẩu..."
            value={matKhau}
            onChange={(e) => setMatKhau(e.target.value)}
            required
          />
        </div>

        {error && (
          <div className="alert-box alert-box--error" role="alert">
            Lỗi: {error}
          </div>
        )}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>
    </section>
  );
}

export default Login;