
import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ isAuthenticated, user, onLogout }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <Link to="/" className="logo-link">
            <span className="logo-icon">📚</span>
            <span className="logo-text">Корочки.есть</span>
          </Link>
        </div>
        
        <nav className="header-nav">
          <Link to="/" className="nav-link">Главная</Link>
          <Link to="/courses" className="nav-link">Курсы</Link>
          <Link to="/about" className="nav-link">О нас</Link>
          <Link to="/contacts" className="nav-link">Контакты</Link>
        </nav>
        
        <div className="header-actions">
          {isAuthenticated ? (
            <div className="user-menu">
              <div className="user-info">
                <span className="user-avatar">
                  {user?.full_name?.[0] || user?.login?.[0] || 'П'}
                </span>
                <span className="user-name">
                  {user?.full_name || user?.login}
                </span>
              </div>
              <div className="user-dropdown">
                <Link to="/applications" className="dropdown-item">
                  <span className="dropdown-icon">📋</span>
                  Мои заявки
                </Link>
                <Link to="/applications/create" className="dropdown-item">
                  <span className="dropdown-icon">📝</span>
                  Новая заявка
                </Link>
                {user?.is_admin && (
                  <Link to="/admin" className="dropdown-item">
                    <span className="dropdown-icon">⚙️</span>
                    Панель администратора
                  </Link>
                )}
                <div className="dropdown-divider"></div>
                <button onClick={onLogout} className="dropdown-item logout">
                  <span className="dropdown-icon">🚪</span>
                  Выйти
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-sm btn-outline">
                Вход
              </Link>
              <Link to="/register" className="btn btn-sm btn-primary">
                Регистрация
              </Link>
            </div>
          )}
        </div>
        
        <button className="mobile-menu-btn">
          <span className="menu-icon">☰</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
