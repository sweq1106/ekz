import React from 'react';

const StatusBadge = ({ status, size = 'medium' }) => {
  const sizeStyles = {
    small: {
      padding: '2px 8px',
      fontSize: '12px'
    },
    medium: {
      padding: '4px 12px',
      fontSize: '14px'
    },
    large: {
      padding: '6px 16px',
      fontSize: '16px'
    }
  };

  const getStatusConfig = (status) => {
    switch(status) {
      case 'Новая':
        return {
          backgroundColor: '#bee3f8',
          color: '#2c5282',
          icon: '🆕'
        };
      case 'Идет обучение':
        return {
          backgroundColor: '#fed7d7',
          color: '#9b2c2c',
          icon: '📚'
        };
      case 'Обучение завершено':
        return {
          backgroundColor: '#c6f6d5',
          color: '#276749',
          icon: '✅'
        };
      case 'Отклонена':
        return {
          backgroundColor: '#e2e8f0',
          color: '#4a5568',
          icon: '❌'
        };
      default:
        return {
          backgroundColor: '#e2e8f0',
          color: '#4a5568',
          icon: '❓'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeStyle = sizeStyles[size] || sizeStyles.medium;

  return (
    <span style={{
      ...styles.badge,
      ...sizeStyle,
      backgroundColor: config.backgroundColor,
      color: config.color
    }}>
      {config.icon} {status}
    </span>
  );
};

const styles = {
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    borderRadius: '20px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  }
};

export default StatusBadge;
