import React, { useState } from 'react';

const ApplicationCard = ({ application, onFeedbackSubmit }) => {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (feedback.trim() && onFeedbackSubmit) {
      onFeedbackSubmit(application.id, feedback);
      setFeedback('');
      setShowFeedbackForm(false);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.courseInfo}>
          <h3 style={styles.courseTitle}>{application.course_name}</h3>
          <p style={styles.date}>Дата начала: {application.start_date}</p>
        </div>
        <div style={styles.statusContainer}>
          <span style={getStatusStyle(application.status)}>
            {application.status}
          </span>
        </div>
      </div>
      
      <div style={styles.details}>
        <div style={styles.detail}>
          <span style={styles.detailLabel}>ID заявки:</span>
          <span style={styles.detailValue}>#{application.id}</span>
        </div>
        <div style={styles.detail}>
          <span style={styles.detailLabel}>Способ оплаты:</span>
          <span style={styles.detailValue}>
            {application.payment_method === 'cash' ? 'Наличные' : 'По номеру телефона'}
          </span>
        </div>
        <div style={styles.detail}>
          <span style={styles.detailLabel}>Дата создания:</span>
          <span style={styles.detailValue}>
            {application.created_at ? new Date(application.created_at).toLocaleDateString('ru-RU') : 'Не указана'}
          </span>
        </div>
      </div>
      
      {application.status === 'Обучение завершено' && !application.feedback && (
        <div style={styles.feedbackSection}>
          {!showFeedbackForm ? (
            <button 
              onClick={() => setShowFeedbackForm(true)}
              style={styles.feedbackButton}
            >
              ✍️ Оставить отзыв о курсе
            </button>
          ) : (
            <form onSubmit={handleSubmitFeedback} style={styles.feedbackForm}>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Напишите ваш отзыв о курсе..."
                style={styles.textarea}
                rows={3}
                required
              />
              <div style={styles.feedbackActions}>
                <button type="submit" style={styles.submitButton}>
                  Отправить отзыв
                </button>
                <button 
                  type="button"
                  onClick={() => setShowFeedbackForm(false)}
                  style={styles.cancelButton}
                >
                  Отмена
                </button>
              </div>
            </form>
          )}
        </div>
      )}
      
      {application.feedback && (
        <div style={styles.existingFeedback}>
          <h4 style={styles.feedbackTitle}>Ваш отзыв:</h4>
          <p style={styles.feedbackText}>"{application.feedback}"</p>
        </div>
      )}
    </div>
  );
};

const getStatusStyle = (status) => {
  const baseStyle = {
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    display: 'inline-block'
  };
  
  switch(status) {
    case 'Новая':
      return { ...baseStyle, backgroundColor: '#bee3f8', color: '#2c5282' };
    case 'Идет обучение':
      return { ...baseStyle, backgroundColor: '#fed7d7', color: '#9b2c2c' };
    case 'Обучение завершено':
      return { ...baseStyle, backgroundColor: '#c6f6d5', color: '#276749' };
    case 'Отклонена':
      return { ...baseStyle, backgroundColor: '#e2e8f0', color: '#4a5568' };
    default:
      return baseStyle;
  }
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '16px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e2e8f0',
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)'
    }
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '12px'
  },
  courseInfo: {
    flex: 1
  },
  courseTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2d3748',
    margin: '0 0 8px 0'
  },
  date: {
    fontSize: '14px',
    color: '#718096',
    margin: 0
  },
  statusContainer: {
    display: 'flex',
    alignItems: 'center'
  },
  details: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '20px',
    padding: '16px',
    backgroundColor: '#f7fafc',
    borderRadius: '8px'
  },
  detail: {
    display: 'flex',
    flexDirection: 'column'
  },
  detailLabel: {
    fontSize: '12px',
    color: '#718096',
    marginBottom: '4px',
    textTransform: 'uppercase',
    fontWeight: '600'
  },
  detailValue: {
    fontSize: '14px',
    color: '#2d3748',
    fontWeight: '500'
  },
  feedbackSection: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0'
  },
  feedbackButton: {
    backgroundColor: '#48bb78',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: '#38a169'
    }
  },
  feedbackForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    resize: 'vertical',
    minHeight: '80px',
    '&:focus': {
      outline: 'none',
      borderColor: '#667eea'
    }
  },
  feedbackActions: {
    display: 'flex',
    gap: '12px'
  },
  submitButton: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1
  },
  cancelButton: {
    backgroundColor: '#e2e8f0',
    color: '#4a5568',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1
  },
  existingFeedback: {
    marginTop: '20px',
    padding: '16px',
    backgroundColor: '#f0fff4',
    borderRadius: '8px',
    borderLeft: '4px solid #48bb78'
  },
  feedbackTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#276749',
    margin: '0 0 8px 0'
  },
  feedbackText: {
    fontSize: '14px',
    color: '#2d3748',
    margin: 0,
    fontStyle: 'italic'
  }
};

export default ApplicationCard;
