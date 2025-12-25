import React from 'react';

const ApplicationTable = ({ applications, onStatusChange }) => {
  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Пользователь</th>
            <th style={styles.th}>Курс</th>
            <th style={styles.th}>Дата начала</th>
            <th style={styles.th}>Способ оплаты</th>
            <th style={styles.th}>Статус</th>
            <th style={styles.th}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id} style={styles.tr}>
              <td style={styles.td}>#{app.id}</td>
              <td style={styles.td}>{app.user?.full_name || app.user?.login || 'Неизвестно'}</td>
              <td style={styles.td}>{app.course_name}</td>
              <td style={styles.td}>{app.start_date}</td>
              <td style={styles.td}>
                {app.payment_method === 'cash' ? 'Наличные' : 'По номеру телефона'}
              </td>
              <td style={styles.td}>
                <span style={getStatusStyle(app.status)}>
                  {app.status}
                </span>
              </td>
              <td style={styles.td}>
                <select 
                  value={app.status} 
                  onChange={(e) => onStatusChange(app.id, e.target.value)}
                  style={styles.select}
                >
                  <option value="Новая">Новая</option>
                  <option value="Идет обучение">Идет обучение</option>
                  <option value="Обучение завершено">Обучение завершено</option>
                  <option value="Отклонена">Отклонена</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {applications.length === 0 && (
        <div style={styles.empty}>
          <p>Нет заявок для отображения</p>
        </div>
      )}
    </div>
  );
};

const getStatusStyle = (status) => {
  const baseStyle = {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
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
  container: {
    overflowX: 'auto',
    marginTop: '20px'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '800px'
  },
  th: {
    backgroundColor: '#f7fafc',
    padding: '12px 16px',
    textAlign: 'left',
    color: '#4a5568',
    fontWeight: '600',
    borderBottom: '2px solid #e2e8f0',
    fontSize: '14px'
  },
  tr: {
    borderBottom: '1px solid #e2e8f0',
    '&:hover': {
      backgroundColor: '#f7fafc'
    }
  },
  td: {
    padding: '12px 16px',
    color: '#2d3748',
    fontSize: '14px'
  },
  select: {
    padding: '6px 10px',
    border: '1px solid #cbd5e0',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: 'white',
    cursor: 'pointer',
    minWidth: '150px'
  },
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#718096',
    fontSize: '16px'
  }
};

export default ApplicationTable;
