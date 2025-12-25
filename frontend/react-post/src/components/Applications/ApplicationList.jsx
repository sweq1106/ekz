import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ApplicationCard from './ApplicationCard';

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    setLoading(true);
    setTimeout(() => {
      const mockApplications = [
        {
          id: 1,
          course_name: 'Основы алгоритмизации и программирования',
          start_date: '15.01.2024',
          payment_method: 'cash',
          status: 'Новая',
          created_at: '2024-01-10T10:30:00',
          feedback: ''
        },
        {
          id: 2,
          course_name: 'Основы веб-дизайна',
          start_date: '20.02.2024',
          payment_method: 'phone',
          status: 'Идет обучение',
          created_at: '2024-01-05T14:20:00',
          feedback: ''
        },
        {
          id: 3,
          course_name: 'Основы проектирования баз данных',
          start_date: '01.03.2024',
          payment_method: 'cash',
          status: 'Обучение завершено',
          created_at: '2023-12-15T09:15:00',
          feedback: 'Отличный курс, все очень понятно объясняют!'
        },
        {
          id: 4,
          course_name: 'Основы алгоритмизации и программирования',
          start_date: '10.11.2023',
          payment_method: 'phone',
          status: 'Обучение завершено',
          created_at: '2023-10-01T11:45:00',
          feedback: ''
        }
      ];
      setApplications(mockApplications);
      setLoading(false);
    }, 1000);
  };

  const handleFeedbackClick = (appId) => {
    setSelectedAppId(appId);
    setFeedbackText('');
    setShowFeedbackModal(true);
  };

  const submitFeedback = () => {
    if (!feedbackText.trim()) {
      alert('Введите текст отзыва');
      return;
    }

    // Обновляем заявку с отзывом
    setApplications(prev => prev.map(app => 
      app.id === selectedAppId 
        ? { ...app, feedback: feedbackText }
        : app
    ));

    setShowFeedbackModal(false);
    alert('✅ Отзыв успешно добавлен!');
  };

  const getCompletedApplications = () => {
    return applications.filter(app => app.status === 'Обучение завершено');
  };

  const getOtherApplications = () => {
    return applications.filter(app => app.status !== 'Обучение завершено');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">📋 Мои заявки</h1>
        <p className="page-subtitle">История ваших заявок на обучение</p>
      </div>

      <div className="applications-actions">
        <Link to="/applications/create" className="btn btn-primary">
          📝 Подать новую заявку
        </Link>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Загрузка заявок...</p>
        </div>
      ) : (
        <>
          {/* Завершенные курсы (можно оставить отзыв) */}
          {getCompletedApplications().length > 0 && (
            <div className="applications-section">
              <h2 className="section-title">
                <span className="section-icon">✅</span>
                Завершенные курсы
                <span className="section-badge">
                  {getCompletedApplications().length}
                </span>
              </h2>
              <p className="section-subtitle">
                Вы можете оставить отзыв о пройденных курсах
              </p>
              
              <div className="applications-grid">
                {getCompletedApplications().map(app => (
                  <ApplicationCard 
                    key={app.id}
                    application={app}
                    onFeedbackSubmit={handleFeedbackClick}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Остальные заявки */}
          {getOtherApplications().length > 0 && (
            <div className="applications-section">
              <h2 className="section-title">
                <span className="section-icon">📋</span>
                Другие заявки
                <span className="section-badge">
                  {getOtherApplications().length}
                </span>
              </h2>
              
              <div className="applications-grid">
                {getOtherApplications().map(app => (
                  <ApplicationCard 
                    key={app.id}
                    application={app}
                    onFeedbackSubmit={null}
                  />
                ))}
              </div>
            </div>
          )}

          {applications.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>У вас пока нет заявок</h3>
              <p>Подайте первую заявку на обучение</p>
              <Link to="/applications/create" className="btn btn-primary">
                Создать заявку
              </Link>
            </div>
          )}
        </>
      )}

      {/* Модальное окно отзыва */}
      {showFeedbackModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Оставить отзыв о курсе</h3>
              <button 
                className="modal-close"
                onClick={() => setShowFeedbackModal(false)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <p className="modal-info">
                Пожалуйста, поделитесь вашими впечатлениями о курсе. 
                Ваш отзыв поможет другим студентам сделать правильный выбор.
              </p>
              
              <div className="form-group">
                <label className="form-label">Ваш отзыв</label>
                <textarea
                  className="form-textarea"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Расскажите о качестве обучения, материалах, преподавателях..."
                  rows="5"
                />
                <div className="form-hint">
                  Минимум 10 символов, максимум 1000 символов
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => setShowFeedbackModal(false)}
              >
                Отмена
              </button>
              <button 
                className="btn btn-primary"
                onClick={submitFeedback}
                disabled={!feedbackText.trim() || feedbackText.trim().length < 10}
              >
                Отправить отзыв
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationList;