import { useState } from 'react';
import Login from './components/Login';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem('userEmail') || ''
  );
  const [activeView, setActiveView] = useState(() =>
    localStorage.getItem('token') ? 'products' : 'login'
  );

  const handleLoginSuccess = (newToken, email) => {
    setToken(newToken);
    setUserEmail(email);
    setActiveView('products');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setToken('');
    setUserEmail('');
    setActiveView('login');
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar__inner">
          <h1 className="top-bar__title">Quản Lý Sản Phẩm Bảo Mật</h1>

          <nav className="top-nav" aria-label="Điều hướng chính">
            <button
              type="button"
              className={`nav-btn ${activeView === 'login' ? 'nav-btn--active' : ''}`}
              onClick={() => setActiveView('login')}
            >
              Đăng nhập
            </button>

            <button
              type="button"
              className={`nav-btn ${activeView === 'products' ? 'nav-btn--active' : ''}`}
              onClick={() => setActiveView('products')}
            >
              Sản phẩm bảo mật
            </button>

            {token && (
              <button
                type="button"
                className="nav-btn nav-btn--danger"
                onClick={handleLogout}
              >
                Đăng xuất ({userEmail})
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeView === 'login' ? (
          <Login onLoginSuccess={handleLoginSuccess} />
        ) : (
          <ProductList onGoToLogin={() => setActiveView('login')} />
        )}
      </main>
    </div>
  );
}

export default App;