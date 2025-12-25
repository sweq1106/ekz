
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    login: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Для админа делаем исключение - логин "Admin" (5 символов) разрешен
    if (!formData.login.trim()) {
      newErrors.login = 'Введите логин';
    } else if (formData.login !== 'Admin' && formData.login.length < 6) {
      newErrors.login = 'Логин должен содержать минимум 6 символов';
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.login)) {
      newErrors.login = 'Только латинские буквы и цифры';
    }
    
    if (!formData.password) {
      newErrors.password = 'Введите пароль';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Пароль должен содержать минимум 8 символов';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    
    // Имитация запроса к API
    setTimeout(() => {
      if (formData.login === 'Admin' && formData.password === 'KorokNET') {
        const userData = {
          id: 1,
          login: 'Admin',
          full_name: 'Администратор Системы',
          email: 'admin@korochki.ru',
          phone: '8(999)123-45-67',
          is_admin: true
        };
        localStorage.setItem('token', 'fake-jwt-token');
        localStorage.setItem('user', JSON.stringify(userData));
        onLogin(userData);
        navigate('/admin');
      } else if (formData.login === 'testuser' && formData.password === 'test12345') {
        const userData = {
          id: 2,
          login: 'testuser',
          full_name: 'Иванов Иван Иванович',
          email: 'test@example.com',
          phone: '8(999)111-22-33',
          is_admin: false
        };
        localStorage.setItem('token', 'fake-jwt-token');
        localStorage.setItem('user', JSON.stringify(userData));
        onLogin(userData);
        navigate('/applications');
      } else {
        setErrors({ general: 'Неверный логин или пароль' });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h2 className="auth-title">Вход в систему</h2>
          <p className="auth-subtitle">Введите данные для доступа к личному кабинету</p>
        </div>
        
        {errors.general && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            {errors.general}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login" className="form-label">
              Логин
            </label>
            <div className="input-with-icon">
              <span className="input-icon">👤</span>
              <input
                type="text"
                id="login"
                name="login"
                value={formData.login}
                onChange={handleChange}
                className={`form-input ${errors.login ? 'input-error' : ''}`}
                placeholder="Введите ваш логин"
                disabled={isLoading}
              />
            </div>
            {errors.login && (
              <div className="form-error">
                <span className="error-icon">❌</span>
                {errors.login}
              </div>
            )}
            <div className="form-hint">
              Латинские буквы и цифры, от 6 символов (Admin - исключение)
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Пароль
            </label>
            <div className="input-with-icon">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="Введите ваш пароль"
                disabled={isLoading}
              />
            </div>
            {errors.password && (
              <div className="form-error">
                <span className="error-icon">❌</span>
                {errors.password}
              </div>
            )}
            <div className="form-hint">
              Минимум 8 символов
            </div>
          </div>
          
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" className="checkbox" />
              <span>Запомнить меня</span>
            </label>
            <Link to="/forgot-password" className="forgot-link">
              Забыли пароль?
            </Link>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Вход...
              </>
            ) : 'Войти'}
          </button>
          
          <div className="auth-divider">
            <span className="divider-text">или</span>
          </div>
          
          <div className="test-credentials">
            <p className="test-title">Тестовые данные:</p>
            <div className="credentials-grid">
              <div className="credential-card">
                <div className="credential-role">Администратор</div>
                <div className="credential-login">Логин: <strong>Admin</strong></div>
                <div className="credential-password">Пароль: <strong>KorokNET</strong></div>
                <div className="credential-note">⚠️ Исключение: 5 символов</div>
              </div>
              <div className="credential-card">
                <div className="credential-role">Пользователь</div>
                <div className="credential-login">Логин: <strong>testuser</strong></div>
                <div className="credential-password">Пароль: <strong>test12345</strong></div>
                <div className="credential-note">✅ 8 символов</div>
              </div>
            </div>
          </div>
          
          <div className="auth-footer">
            <p className="auth-footer-text">
              Еще нет аккаунта?{' '}
              <Link to="/register" className="auth-link">
                Зарегистрироваться
              </Link>
            </p>
          </div>
        </form>
      </div>
      
      <div className="auth-side">
        <div className="side-content">
          <h3 className="side-title">Преимущества обучения</h3>
          <ul className="side-list">
            <li className="side-item">
              <span className="list-icon">✅</span>
              Доступ к курсам 24/7
            </li>
            <li className="side-item">
              <span className="list-icon">✅</span>
              Поддержка преподавателей
            </li>
            <li className="side-item">
              <span className="list-icon">✅</span>
              Официальный сертификат
            </li>
            <li className="side-item">
              <span className="list-icon">✅</span>
              Гибкий график обучения
            </li>
            <li className="side-item">
              <span className="list-icon">✅</span>
              Практические задания
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
