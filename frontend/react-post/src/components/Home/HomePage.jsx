import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Slider from '../Common/Slider';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Добро пожаловать в портал "Корочки.есть"</h1>
        <p style={styles.heroSubtitle}>
          Онлайн курсы дополнительного профессионального образования
        </p>
        
        {!user ? (
          <div style={styles.ctaButtons}>
            <Link to="/register" style={styles.ctaButton}>
              Начать обучение
            </Link>
            <Link to="/login" style={styles.secondaryButton}>
              Войти в систему
            </Link>
          </div>
        ) : (
          <div style={styles.ctaButtons}>
            <Link to="/applications/create" style={styles.ctaButton}>
              Подать заявку
            </Link>
            <Link to="/applications" style={styles.secondaryButton}>
              Мои заявки
            </Link>
          </div>
        )}
      </div>
      
      <Slider />
      
      <div style={styles.features}>
        <h2 style={styles.featuresTitle}>Наши преимущества</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎓</div>
            <h3>Профессиональные курсы</h3>
            <p>Обучение у практикующих специалистов</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⏰</div>
            <h3>Гибкий график</h3>
            <p>Учитесь в удобное для вас время</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📱</div>
            <h3>Доступ с любого устройства</h3>
            <p>ПК, ноутбук, планшет или смартфон</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📄</div>
            <h3>Официальные сертификаты</h3>
            <p>Получайте документы государственного образца</p>
          </div>
        </div>
      </div>
      
      <div style={styles.courses}>
        <h2 style={styles.coursesTitle}>Популярные курсы</h2>
        <div style={styles.coursesList}>
          {[
            'Основы алгоритмизации и программирования',
            'Основы веб-дизайна',
            'Основы проектирования баз данных',
            'Frontend разработка на React',
            'Backend разработка на Node.js',
          ].map((course, index) => (
            <div key={index} style={styles.courseCard}>
              <h3>{course}</h3>
              <p>Продолжительность: 80 часов</p>
              {user && (
                <Link 
                  to="/applications/create" 
                  state={{ courseName: course }}
                  style={styles.courseButton}
                >
                  Записаться
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  hero: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '15px',
    color: 'white',
    marginBottom: '40px',
  },
  heroTitle: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  heroSubtitle: {
    fontSize: '20px',
    opacity: 0.9,
    marginBottom: '30px',
  },
  ctaButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  ctaButton: {
    backgroundColor: 'white',
    color: '#667eea',
    padding: '15px 30px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '18px',
    transition: 'transform 0.3s',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: 'white',
    border: '2px solid white',
    padding: '15px 30px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '18px',
    transition: 'all 0.3s',
  },
  features: {
    marginBottom: '60px',
  },
  featuresTitle: {
    textAlign: 'center',
    fontSize: '32px',
    marginBottom: '40px',
    color: '#2d3748',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  featureIcon: {
    fontSize: '48px',
    marginBottom: '20px',
  },
  courses: {
    marginBottom: '60px',
  },
  coursesTitle: {
    textAlign: 'center',
    fontSize: '32px',
    marginBottom: '40px',
    color: '#2d3748',
  },
  coursesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  courseCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseButton: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '500',
  },
};

export default HomePage;