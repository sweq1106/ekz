
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">📚</span>
              <span className="logo-text">Корочки.есть</span>
            </div>
            <p className="footer-description">
              Лицензированная образовательная платформа. 
              Все курсы соответствуют профессиональным стандартам.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link">VK</a>
              <a href="#" className="social-link">Telegram</a>
              <a href="#" className="social-link">YouTube</a>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-title">Обучение</h4>
              <Link to="/courses" className="footer-link">Все курсы</Link>
              <Link to="/format" className="footer-link">Форматы обучения</Link>
              <Link to="/certificates" className="footer-link">Сертификаты</Link>
              <Link to="/reviews" className="footer-link">Отзывы</Link>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">О компании</h4>
              <Link to="/about" className="footer-link">О нас</Link>
              <Link to="/team" className="footer-link">Преподаватели</Link>
              <Link to="/career" className="footer-link">Карьера</Link>
              <Link to="/news" className="footer-link">Новости</Link>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">Поддержка</h4>
              <Link to="/faq" className="footer-link">FAQ</Link>
              <Link to="/contacts" className="footer-link">Контакты</Link>
              <Link to="/help" className="footer-link">Помощь</Link>
              <Link to="/docs" className="footer-link">Документы</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2024 Корочки.есть. Все права защищены.
          </div>
          <div className="footer-legal">
            <Link to="/privacy" className="legal-link">Политика конфиденциальности</Link>
            <Link to="/terms" className="legal-link">Пользовательское соглашение</Link>
            <Link to="/offer" className="legal-link">Договор оферты</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
