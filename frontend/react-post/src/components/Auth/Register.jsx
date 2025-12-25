
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    login: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    phone: '',
    email: ''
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
    
    // Специальная валидация для телефона
    if (name === 'phone') {
      const formatted = formatPhoneInput(value);
      if (formatted !== value) {
        e.target.value = formatted;
      }
    }
  };

  const formatPhoneInput = (value) => {
    // Форматирование в реальном времени: 8(999)123-45-67
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length === 0) return '';
    if (numbers.length <= 1) return `8${numbers.substring(1)}`;
    if (numbers.length <= 4) return `8(${numbers.substring(1, 4)}`;
    if (numbers.length <= 7) return `8(${numbers.substring(1, 4)})${numbers.substring(4, 7)}`;
    if (numbers.length <= 9) return `8(${numbers.substring(1, 4)})${numbers.substring(4, 7)}-${numbers.substring(7, 9)}`;
    
    return `8(${numbers.substring(1, 4)})${numbers.substring(4, 7)}-${numbers.substring(7, 9)}-${numbers.substring(9, 11)}`;
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Валидация логина
    if (!formData.login.trim()) {
      newErrors.login = 'Введите логин';
    } else if (formData.login.length < 6) {
      newErrors.login = 'Минимум 6 символов';
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.login)) {
      newErrors.login = 'Только латинские буквы и цифры';
    }
    
    // Валидация пароля
    if (!formData.password) {
      newErrors.password = 'Введите пароль';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Минимум 8 символов';
    }
    
    // Подтверждение пароля
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Подтвердите пароль';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }
    
    // Валидация ФИО
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Введите ФИО';
    } else if (!/^[а-яА-ЯёЁ\s]+$/.test(formData.full_name)) {
      newErrors.full_name = 'Только кириллические буквы';
    } else if (formData.full_name.split(' ').length < 2) {
      newErrors.full_name = 'Введите фамилию и имя';
    }
    
    // Валидация телефона
    if (!formData.phone) {
      newErrors.phone = 'Введите телефон';
    } else if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(formData.phone)) {
      newErrors.phone = 'Формат: 8(XXX)XXX-XX-XX';
    }
    
    // Валидация email
    if (!formData.email) {
      newErrors.email = 'Введите email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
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
      const userData = {
        id: Date.now(),
        login: formData.login,
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        is_admin: formData.login === 'Admin' && formData.password === 'KorokNET'
      };
      
      localStorage.setItem('token', 'fake-jwt-token');
      localStorage.setItem('user', JSON.stringify(userData));
      onRegister(userData);
      setIsLoading(false);
      navigate('/applications');
    }, 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-card wide">
        <div className="auth-header">
          <div className="auth-icon">📝</div>
          <h2 className="auth-title">Регистрация</h2>
          <p className="auth-subtitle">Создайте аккаунт для доступа к курсам</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="login" className="form-label required">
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
                  placeholder="Придумайте логин"
                  disabled={isLoading}
                />
              </div>
              <div className="form-hint">
                Латинские буквы и цифры, от 6 символов
              </div>
              {errors.login && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.login}
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="full_name" className="form-label required">
                ФИО
              </label>
              <div className="input-with-icon">
                <span className="input-icon">📇</span>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={`form-input ${errors.full_name ? 'input-error' : ''}`}
                  placeholder="Иванов Иван Иванович"
                  disabled={isLoading}
                />
              </div>
              <div className="form-hint">
                Полное имя на кириллице
              </div>
              {errors.full_name && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.full_name}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email" className="form-label required">
                Email
              </label>
              <div className="input-with-icon">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="example@mail.ru"
                  disabled={isLoading}
                />
              </div>
              {errors.email && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.email}
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="phone" className="form-label required">
                Телефон
              </label>
              <div className="input-with-icon">
                <span className="input-icon">📱</span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`form-input ${errors.phone ? 'input-error' : ''}`}
                  placeholder="8(999)123-45-67"
                  maxLength="17"
                  disabled={isLoading}
                />
              </div>
              <div className="form-hint">
                Формат: 8(XXX)XXX-XX-XX
              </div>
              {errors.phone && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.phone}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password" className="form-label required">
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
                  placeholder="Придумайте пароль"
                  disabled={isLoading}
                />
              </div>
              <div className="form-hint">
                Минимум 8 символов
              </div>
              {errors.password && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.password}
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label required">
                Подтверждение пароля
              </label>
              <div className="input-with-icon">
                <span className="input-icon">🔐</span>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`}
                  placeholder="Повторите пароль"
                  disabled={isLoading}
                />
              </div>
              {errors.confirmPassword && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.confirmPassword}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-checkbox">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                className="checkbox" 
                required 
              />
              <span>
                Я принимаю{' '}
                <a href="/terms" className="terms-link">
                  пользовательское соглашение
                </a>{' '}
                и даю согласие на обработку персональных данных
              </span>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Регистрация...
              </>
            ) : 'Создать аккаунт'}
          </button>
          
          <div className="auth-footer">
            <p className="auth-footer-text">
              Уже есть аккаунт?{' '}
              <Link to="/login" className="auth-link">
                Войти
              </Link>
            </p>
          </div>
        </form>
      </div>
      
      <div className="auth-side">
        <div className="side-content">
          <h3 className="side-title">Что вы получаете после регистрации:</h3>
          <ul className="side-list">
            <li className="side-item">
              <span className="list-icon">🎯</span>
              <div>
                <strong>Доступ к каталогу курсов</strong>
                <p>Более 50 программ обучения</p>
              </div>
            </li>
            <li className="side-item">
              <span className="list-icon">📊</span>
              <div>
                <strong>Личный кабинет</strong>
                <p>Управление заявками и прогрессом</p>
              </div>
            </li>
            <li className="side-item">
              <span className="list-icon">💬</span>
              <div>
                <strong>Поддержка 24/7</strong>
                <p>Ответы на вопросы от кураторов</p>
              </div>
            </li>
            <li className="side-item">
              <span className="list-icon">📈</span>
              <div>
                <strong>Трудоустройство</strong>
                <p>Помощь в составлении резюме</p>
              </div>
            </li>
          </ul>
          
          <div className="side-note">
            <div className="note-icon">ℹ️</div>
            <p>
              Все данные защищены и не передаются третьим лицам. 
              Мы соблюдаем Федеральный закон №152-ФЗ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
