import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';

// Импортируем компоненты
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ApplicationList from './components/Applications/ApplicationList';
import CreateApplication from './components/Applications/CreateApplication';
import AdminPanel from './components/Admin/AdminPanel';
import Slider from './components/Common/Slider';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  // Главная страница
  const HomePage = () => {
    return (
      <div className="home-page">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-icon">📚</span>
              Корочки.есть
            </h1>
            <p className="hero-subtitle">
              Получите востребованную профессию с официальным сертификатом
            </p>
            <p className="hero-description">
              Онлайн курсы дополнительного профессионального образования 
              от практикующих специалистов
            </p>
            
            <div className="hero-buttons">
              {!isAuthenticated ? (
                <>
                  <Link to="/register" className="btn btn-primary">
                    <span className="btn-icon">🚀</span>
                    Начать обучение
                  </Link>
                  <Link to="/login" className="btn btn-outline">
                    <span className="btn-icon">🔐</span>
                    Войти в систему
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/applications/create" className="btn btn-primary">
                    <span className="btn-icon">📝</span>
                    Подать заявку
                  </Link>
                  <Link to="/applications" className="btn btn-outline">
                    <span className="btn-icon">📋</span>
                    Мои заявки
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <div className="floating-icon">🎓</div>
              <div className="floating-icon">💻</div>
              <div className="floating-icon">📈</div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-number">1500+</div>
              <div className="stat-label">Выпускников</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Довольных студентов</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Поддержка</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Курсов</div>
            </div>
          </div>
        </div>

        {/* Slider */}
        <Slider />

        {/* Courses Section */}
        <div className="courses-section">
          <div className="section-header">
            <h2 className="section-title">Популярные курсы</h2>
            <p className="section-subtitle">Выберите направление для развития</p>
          </div>
          
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-icon">👨‍💻</div>
              <h3 className="course-name">Frontend-разработка</h3>
              <p className="course-description">
                Современные технологии: React, TypeScript, Redux
              </p>
              <div className="course-meta">
                <span className="course-duration">4 месяца</span>
                <span className="course-price">от 35 000 ₽</span>
              </div>
              <Link to="/applications/create" className="course-button">
                Записаться
              </Link>
            </div>
            
            <div className="course-card">
              <div className="course-icon">🗄️</div>
              <h3 className="course-name">Backend-разработка</h3>
              <p className="course-description">
                Node.js, PostgreSQL, Docker, архитектура приложений
              </p>
              <div className="course-meta">
                <span className="course-duration">5 месяцев</span>
                <span className="course-price">от 40 000 ₽</span>
              </div>
              <Link to="/applications/create" className="course-button">
                Записаться
              </Link>
            </div>
            
            <div className="course-card">
              <div className="course-icon">📱</div>
              <h3 className="course-name">UI/UX Дизайн</h3>
              <p className="course-description">
                Figma, прототипирование, пользовательский опыт
              </p>
              <div className="course-meta">
                <span className="course-duration">3 месяца</span>
                <span className="course-price">от 30 000 ₽</span>
              </div>
              <Link to="/applications/create" className="course-button">
                Записаться
              </Link>
            </div>
            
            <div className="course-card">
              <div className="course-icon">📊</div>
              <h3 className="course-name">Data Science</h3>
              <p className="course-description">
                Python, машинное обучение, анализ данных
              </p>
              <div className="course-meta">
                <span className="course-duration">6 месяцев</span>
                <span className="course-price">от 45 000 ₽</span>
              </div>
              <Link to="/applications/create" className="course-button">
                Записаться
              </Link>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="process-section">
          <div className="section-header">
            <h2 className="section-title">Как это работает</h2>
            <p className="section-subtitle">4 простых шага к новым знаниям</p>
          </div>
          
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">Регистрация</h3>
                <p className="step-description">
                  Создайте аккаунт и заполните профиль
                </p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">Выбор курса</h3>
                <p className="step-description">
                  Выберите подходящий курс и формат обучения
                </p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">Оплата</h3>
                <p className="step-description">
                  Оплатите удобным способом
                </p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3 className="step-title">Обучение</h3>
                <p className="step-description">
                  Начните обучение и получите сертификат
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Router>
      <div className="app">
        <Header isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={
              isAuthenticated ? <Navigate to="/applications" /> : <Login 
                onLogin={(userData) => {
                  setIsAuthenticated(true);
                  setUser(userData);
                }}
              />
            } />
            <Route path="/register" element={
              isAuthenticated ? <Navigate to="/applications" /> : <Register 
                onRegister={(userData) => {
                  setIsAuthenticated(true);
                  setUser(userData);
                }}
              />
            } />
            <Route path="/applications" element={
              isAuthenticated ? <ApplicationList /> : <Navigate to="/login" />
            } />
            <Route path="/applications/create" element={
              isAuthenticated ? <CreateApplication /> : <Navigate to="/login" />
            } />
            <Route path="/admin" element={
              isAuthenticated && user?.is_admin ? <AdminPanel /> : <Navigate to="/" />
            } />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
