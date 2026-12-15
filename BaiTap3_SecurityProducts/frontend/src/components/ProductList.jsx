import { useState, useEffect } from 'react';
import axios from 'axios';

const PRODUCTS_URL = 'http://localhost:3000/api/products';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(price) || 0);
}

function ProductList({ onGoToLogin }) {
  // 3 state bắt buộc theo đề bài: data, loading, error
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    setError('');

    const token = localStorage.getItem('token');

    try {
      const response = await axios.get(PRODUCTS_URL, {
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
        },
      });
      setData(response.data);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Không thể tải danh sách sản phẩm. Hãy kiểm tra kết nối máy chủ.';
      setError(msg);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // Gọi GET /api/products khi component vừa mount
  useEffect(() => {
    let cancelled = false;

    const loadInitialProducts = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get(PRODUCTS_URL, {
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          },
        });
        if (!cancelled) {
          setData(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          const msg =
            err.response?.data?.message ||
            'Không thể tải danh sách sản phẩm. Hãy kiểm tra kết nối máy chủ.';
          setError(msg);
          setData([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadInitialProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="panel products-panel" aria-labelledby="products-heading">
      <div className="panel-header">
        <div>
          <h2 id="products-heading" className="panel-title">
            Danh sách sản phẩm bảo mật
          </h2>
          <p className="panel-desc">
            Dữ liệu tải từ GET /api/products (yêu cầu JWT Bearer Token hợp lệ).
          </p>
        </div>

        <button
          type="button"
          className="btn-outline"
          onClick={fetchProducts}
          disabled={loading}
        >
          Tải lại
        </button>
      </div>

      {loading ? (
        <p className="status-loading" aria-busy="true">
          Đang tải...
        </p>
      ) : error ? (
        <div className="error-state" role="alert">
          <div className="alert-box alert-box--error">Lỗi: {error}</div>
          <button type="button" className="btn-primary" onClick={onGoToLogin}>
            Đi tới trang Đăng nhập
          </button>
        </div>
      ) : (
        <ul className="product-list">
          {data.map((product) => (
            <li key={product._id || product.id} className="product-item">
              <div className="product-item__main">
                <span className="product-item__name">{product.name}</span>
                <span className="product-item__category">
                  {product.category} · Tồn kho: {product.stock}
                </span>
              </div>
              <span className="product-item__price">
                {formatPrice(product.price)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ProductList;