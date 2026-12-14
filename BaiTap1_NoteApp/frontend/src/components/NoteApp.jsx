import { useState, useEffect } from 'react';
import axios from 'axios';
import './NoteApp.css';

const API_URL = 'http://localhost:5000/api/notes';

function PinIcon() {
  return (
    <svg
      className="icon"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function formatCreatedAt(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return 'Không rõ thời gian';
  }
  const time = date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const day = date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return `${time} · ${day}`;
}

function NoteApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [lastAddedId, setLastAddedId] = useState(null);

  // 1. Gọi GET /api/notes khi component render lần đầu tiên
  useEffect(() => {
    let cancelled = false;

    const loadInitialNotes = async () => {
      try {
        const response = await axios.get(API_URL);
        if (!cancelled) {
          setNotes(response.data);
        }
      } catch (error) {
        console.error('Lỗi khi tải danh sách ghi chú:', error);
        if (!cancelled) {
          setLoadError(
            'Không thể tải danh sách ghi chú. Hãy kiểm tra Backend tại cổng 5000 đã chạy chưa.'
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadInitialNotes();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRetryLoad = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách ghi chú:', error);
      setLoadError(
        'Không thể tải danh sách ghi chú. Hãy kiểm tra Backend tại cổng 5000 đã chạy chưa.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Xử lý submit form -> gọi POST /api/notes và cập nhật UI ngay
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setStatusMessage('');

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError('Tiêu đề ghi chú không được để trống.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(API_URL, {
        title: trimmedTitle,
        content: content.trim(),
        isPinned,
      });

      const createdNote = response.data;
      setNotes((prevNotes) => [createdNote, ...prevNotes]);
      setLastAddedId(createdNote._id);

      setTitle('');
      setContent('');
      setIsPinned(false);
      setStatusMessage('Đã thêm ghi chú mới vào danh sách.');
    } catch (error) {
      console.error('Lỗi khi thêm ghi chú:', error);
      setFormError(
        'Không thể lưu ghi chú lúc này. Vui lòng thử lại sau vài giây.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTextareaKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !isSubmitting) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  const pinnedCount = notes.filter((note) => note.isPinned).length;

  return (
    <div className="note-app">
      <header className="note-header">
        <div className="note-header__inner">
          <h1 className="note-header__title">Quản Lý Ghi Chú</h1>
          <p className="note-header__summary">
            {notes.length} ghi chú · {pinnedCount} đã ghim
          </p>
        </div>
      </header>

      <main className="note-workspace">
        <section className="composer-panel" aria-labelledby="composer-heading">
          <h2 id="composer-heading" className="panel-heading">
            Tạo ghi chú mới
          </h2>

          <form className="note-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="note-title" className="form-label">
                Tiêu đề
                <span className="form-required" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="note-title"
                className="form-input"
                type="text"
                placeholder="Ví dụ: Ôn tập Express và Mongoose"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="note-content" className="form-label">
                Nội dung
              </label>
              <textarea
                id="note-content"
                className="form-textarea"
                placeholder="Ghi lại ý chính, công việc cần làm..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={handleTextareaKeyDown}
              />
              <p className="form-hint">Nhấn Ctrl + Enter để lưu nhanh.</p>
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

            <div className="form-actions">
              <label className="pin-toggle">
                <input
                  type="checkbox"
                  className="pin-toggle__checkbox"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                />
                <span>Ghim ghi chú</span>
              </label>

              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang lưu...' : 'Thêm Ghi Chú'}
              </button>
            </div>
          </form>
        </section>

        <section className="notes-panel" aria-labelledby="notes-heading">
          <div className="notes-panel__header">
            <h2 id="notes-heading" className="notes-panel__heading">
              Danh sách ghi chú
            </h2>
            <span className="notes-panel__sort">Sắp xếp: Mới nhất lên đầu</span>
          </div>

          {isLoading ? (
            <div className="skeleton-list" aria-busy="true" aria-label="Đang tải ghi chú">
              <div className="skeleton-row">
                <div className="skeleton-bar skeleton-bar--title" />
                <div className="skeleton-bar skeleton-bar--body" />
                <div className="skeleton-bar skeleton-bar--meta" />
              </div>
              <div className="skeleton-row">
                <div className="skeleton-bar skeleton-bar--title" />
                <div className="skeleton-bar skeleton-bar--body" />
                <div className="skeleton-bar skeleton-bar--meta" />
              </div>
            </div>
          ) : loadError ? (
            <div className="state-box" role="alert">
              <p className="state-box__title">Không tải được dữ liệu</p>
              <p className="state-box__desc">{loadError}</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleRetryLoad}
              >
                Thử tải lại
              </button>
            </div>
          ) : notes.length === 0 ? (
            <div className="state-box">
              <p className="state-box__title">Chưa có ghi chú nào</p>
              <p className="state-box__desc">
                Nhập tiêu đề và nội dung ở khung bên trái, sau đó nhấn &ldquo;Thêm Ghi Chú&rdquo; để lưu vào cơ sở dữ liệu.
              </p>
            </div>
          ) : (
            <ul className="note-list">
              {notes.map((note) => (
                <li
                  key={note._id}
                  className={`note-item${note.isPinned ? ' note-item--pinned' : ''}${
                    note._id === lastAddedId ? ' note-item--just-added' : ''
                  }`}
                >
                  <article>
                    <div className="note-item__top">
                      <h3 className="note-item__title">{note.title}</h3>
                      <span
                        className={`pin-status ${
                          note.isPinned
                            ? 'pin-status--pinned'
                            : 'pin-status--unpinned'
                        }`}
                      >
                        {note.isPinned && <PinIcon />}
                        {note.isPinned ? 'Đã ghim' : 'Chưa ghim'}
                      </span>
                    </div>

                    {note.content ? (
                      <p className="note-item__content">{note.content}</p>
                    ) : (
                      <p className="note-item__content note-item__content--empty">
                        Không có nội dung
                      </p>
                    )}

                    <div className="note-item__meta">
                      <ClockIcon />
                      <time dateTime={note.createdAt}>
                        Tạo lúc {formatCreatedAt(note.createdAt)}
                      </time>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default NoteApp;
