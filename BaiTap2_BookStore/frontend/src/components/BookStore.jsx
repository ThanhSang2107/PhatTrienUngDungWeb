import { useState, useEffect } from 'react';
import axios from 'axios';
import './BookStore.css';

const API_URL = 'http://localhost:5000/api/books';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(price) || 0);
}

function BookStore() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // 1. Gọi GET /api/books khi component vừa mount
  useEffect(() => {
    let cancelled = false;

    const loadBooks = async () => {
      try {
        const response = await axios.get(API_URL);
        if (!cancelled) {
          setBooks(response.data);
        }
      } catch (error) {
        console.error('Lỗi khi tải danh sách sách:', error);
        if (!cancelled) {
          setLoadError(
            'Không thể tải danh sách sách. Hãy kiểm tra Backend tại cổng 5000 đã chạy chưa.'
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadBooks();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRetryLoad = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách sách:', error);
      setLoadError(
        'Không thể tải danh sách sách. Hãy kiểm tra Backend tại cổng 5000 đã chạy chưa.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Xử lý submit form -> gọi POST /api/books và cập nhật danh sách ngay
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setStatusMessage('');

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const numericPrice = Number(price);

    if (!trimmedTitle || !trimmedAuthor) {
      setFormError('Vui lòng nhập đầy đủ Tên sách và Tác giả.');
      return;
    }

    if (price === '' || Number.isNaN(numericPrice) || numericPrice < 0) {
      setFormError('Giá tiền phải là một số lớn hơn hoặc bằng 0.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(API_URL, {
        title: trimmedTitle,
        author: trimmedAuthor,
        price: numericPrice,
      });

      // Cập nhật ngay cuốn sách mới lên đầu bảng (không cần reload trang)
      setBooks((prevBooks) => [response.data, ...prevBooks]);

      // Reset form sau khi thêm thành công
      setTitle('');
      setAuthor('');
      setPrice('');
      setStatusMessage('Đã thêm sách mới thành công.');
    } catch (error) {
      console.error('Lỗi khi thêm sách:', error);
      setFormError('Không thể thêm sách lúc này. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Click đổi trạng thái Đã xuất bản / Chưa xuất bản -> gọi PATCH /api/books/:id
  const handleTogglePublish = async (book) => {
    setUpdatingId(book._id);
    setLoadError('');
    try {
      const response = await axios.patch(`${API_URL}/${book._id}`, {
        isPublished: !book.isPublished,
      });

      const updatedBook = response.data;
      setBooks((prevBooks) =>
        prevBooks.map((item) => (item._id === updatedBook._id ? updatedBook : item))
      );
    } catch (error) {
      console.error('Lỗi khi cập nhật trạng thái sách:', error);
      setFormError('Không thể cập nhật trạng thái xuất bản. Vui lòng thử lại.');
    } finally {
      setUpdatingId(null);
    }
  };

  const publishedCount = books.filter((book) => book.isPublished).length;

  return (
    <div className="bookstore-app">
      <header className="store-header">
        <div className="store-header__inner">
          <h1 className="store-header__title">Quản Lý Sách — Book Store</h1>
          <p className="store-header__summary">
            {books.length} đầu sách · {publishedCount} đã xuất bản
          </p>
        </div>
      </header>

      <main className="store-workspace">
        <section className="form-panel" aria-labelledby="add-book-heading">
          <h2 id="add-book-heading" className="panel-title">
            Thêm sách mới
          </h2>

          <form className="book-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="book-title" className="form-label">
                Tên sách <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="book-title"
                className="form-input"
                type="text"
                placeholder="Ví dụ: Lập trình JavaScript hiện đại"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="book-author" className="form-label">
                Tác giả <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="book-author"
                className="form-input"
                type="text"
                placeholder="Ví dụ: Nguyễn Văn A"
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  if (formError) setFormError('');
                }}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="book-price" className="form-label">
                Giá tiền (VNĐ) <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="book-price"
                className="form-input"
                type="number"
                min="0"
                step="1000"
                placeholder="Ví dụ: 150000"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (formError) setFormError('');
                }}
                required
              />
            </div>

            {formError && (
              <div className="feedback feedback--error" role="alert">
                {formError}
              </div>
            )}

            {statusMessage && (
              <div className="feedback feedback--success" role="status" aria-live="polite">
                {statusMessage}
              </div>
            )}

            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Đang lưu...' : 'Thêm sách'}
            </button>
          </form>
        </section>

        <section className="table-panel" aria-labelledby="book-list-heading">
          <div className="table-panel__header">
            <h2 id="book-list-heading" className="panel-title">
              Danh sách sách
            </h2>
            <span className="table-panel__meta">
              Nhấn nút trạng thái để đổi Đã xuất bản / Chưa xuất bản
            </span>
          </div>

          {isLoading ? (
            <div className="state-box" aria-busy="true">
              Đang tải danh sách sách...
            </div>
          ) : loadError ? (
            <div className="state-box" role="alert">
              <p className="state-box__title">Không tải được dữ liệu</p>
              <p className="state-box__desc">{loadError}</p>
              <button type="button" className="btn-retry" onClick={handleRetryLoad}>
                Thử tải lại
              </button>
            </div>
          ) : books.length === 0 ? (
            <div className="state-box">
              <p className="state-box__title">Chưa có cuốn sách nào</p>
              <p className="state-box__desc">
                Nhập thông tin ở biểu mẫu bên trái và nhấn &ldquo;Thêm sách&rdquo; để lưu vào BookStoreDB.
              </p>
            </div>
          ) : (
            <div className="table-scroll">
              <table className="book-table">
                <thead>
                  <tr>
                    <th className="col-index">#</th>
                    <th>Tên sách</th>
                    <th>Tác giả</th>
                    <th className="col-price">Giá tiền</th>
                    <th className="col-status">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book, index) => (
                    <tr key={book._id}>
                      <td className="col-index">{index + 1}</td>
                      <td className="cell-title">{book.title}</td>
                      <td className="cell-author">{book.author}</td>
                      <td className="col-price">{formatPrice(book.price)}</td>
                      <td className="col-status">
                        <button
                          type="button"
                          className={`status-btn ${
                            book.isPublished
                              ? 'status-btn--published'
                              : 'status-btn--draft'
                          }`}
                          onClick={() => handleTogglePublish(book)}
                          disabled={updatingId === book._id}
                          aria-pressed={book.isPublished}
                          title="Nhấn để đổi trạng thái xuất bản"
                        >
                          {updatingId === book._id
                            ? 'Đang đổi...'
                            : book.isPublished
                              ? 'Đã xuất bản'
                              : 'Chưa xuất bản'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default BookStore;