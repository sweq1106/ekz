import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationTable from './ApplicationTable';
import StatusBadge from '../Common/StatusBadge';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    inProgress: 0,
    completed: 0,
    rejected: 0
  });
  const [filters, setFilters] = useState({
    status: 'Все',
    search: '',
    page: 1,
    limit: 10
  });
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    status: '',
    comment: ''
  });

  // Загрузка данных
  useEffect(() => {
    loadApplications();
    loadStats();
  }, [filters]);

  const loadApplications = async () => {
    setIsLoading(true);
    // Имитация загрузки данных
    setTimeout(() => {
      const mockApplications = [
        {
          id: 1,
          user: { full_name: 'Иванов Иван Иванович', email: 'ivan@example.com' },
          course_name: 'Основы алгоритмизации и программирования',
          start_date: '15.01.2024',
          payment_method: 'cash',
          status: 'Новая',
          created_at: '2024-01-10T10:30:00',
          feedback: ''
        },
        {
          id: 2,
          user: { full_name: 'Петров Петр Петрович', email: 'petr@example.com' },
          course_name: 'Основы веб-дизайна',
          start_date: '20.02.2024',
          payment_method: 'phone',
          status: 'Идет обучение',
          created_at: '2024-01-05T14:20:00',
          feedback: ''
        },
        {
          id: 3,
          user: { full_name: 'Сидорова Анна Сергеевна', email: 'anna@example.com' },
          course_name: 'Основы проектирования баз данных',
          start_date: '01.03.2024',
          payment_method: 'cash',
          status: 'Обучение завершено',
          created_at: '2023-12-15T09:15:00',
          feedback: 'Отличный курс, все очень понятно объясняют!'
        }
      ];
      
      // Фильтрация
      let filtered = [...mockApplications];
      if (filters.status !== 'Все') {
        filtered = filtered.filter(app => app.status === filters.status);
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(app => 
          app.user.full_name.toLowerCase().includes(searchLower) ||
          app.user.email.toLowerCase().includes(searchLower) ||
          app.course_name.toLowerCase().includes(searchLower)
        );
      }
      
      setApplications(filtered);
      setPagination({
        total: filtered.length,
        pages: Math.ceil(filtered.length / filters.limit)
      });
      setIsLoading(false);
    }, 500);
  };

  const loadStats = async () => {
    // Имитация статистики
    setStats({
      total: 24,
      new: 8,
      inProgress: 12,
      completed: 3,
      rejected: 1
    });
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleStatusChange = (applicationId, newStatus) => {
    setSelectedApplication(applicationId);
    setModalData({ status: newStatus, comment: '' });
    setShowModal(true);
  };

  const confirmStatusChange = () => {
    // Обновляем статус заявки
    setApplications(prev => prev.map(app => 
      app.id === selectedApplication 
        ? { ...app, status: modalData.status } 
        : app
    ));
    
    // Обновляем статистику
    setStats(prev => {
      const newStats = { ...prev };
      const oldApp = applications.find(app => app.id === selectedApplication);
      
      // Уменьшаем счетчик старого статуса
      if (oldApp) {
        switch(oldApp.status) {
          case 'Новая': newStats.new--; break;
          case 'Идет обучение': newStats.inProgress--; break;
          case 'Обучение завершено': newStats.completed--; break;
          case 'Отклонена': newStats.rejected--; break;
        }
      }
      
      // Увеличиваем счетчик нового статуса
      switch(modalData.status) {
        case 'Новая': newStats.new++; break;
        case 'Идет обучение': newStats.inProgress++; break;
        case 'Обучение завершено': newStats.completed++; break;
        case 'Отклонена': newStats.rejected++; break;
      }
      
      return newStats;
    });
    
    setShowModal(false);
    alert(`✅ Статус заявки #${selectedApplication} изменен на "${modalData.status}"`);
  };

  const exportToExcel = () => {
    alert('Экспорт в Excel выполнен успешно!');
  };

  return (
    <div className="admin-panel">
      <div className="page-header">
        <div className="header-content">
          <h1 className="page-title">🛠 Панель администратора</h1>
          <p className="page-subtitle">Управление заявками на обучение</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline" onClick={exportToExcel}>
            📊 Экспорт в Excel
          </button>
        </div>
      </div>
      
      {/* Статистика */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Всего заявок</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🆕</div>
          <div className="stat-content">
            <div className="stat-number">{stats.new}</div>
            <div className="stat-label">Новых</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-number">{stats.inProgress}</div>
            <div className="stat-label">Идет обучение</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-number">{stats.completed}</div>
            <div className="stat-label">Завершено</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <div className="stat-number">{stats.rejected}</div>
            <div className="stat-label">Отклонено</div>
          </div>
        </div>
      </div>
      
      {/* Фильтры */}
      <div className="filters-panel">
        <div className="filters-row">
          <div className="filter-group">
            <label className="filter-label">Статус</label>
            <select 
              className="filter-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="Все">Все статусы</option>
              <option value="Новая">Новые</option>
              <option value="Идет обучение">Идет обучение</option>
              <option value="Обучение завершено">Завершено</option>
              <option value="Отклонена">Отклонено</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">Поиск</label>
            <div className="search-input">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Поиск по ФИО, email или курсу..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="search-field"
              />
            </div>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">На странице</label>
            <select 
              className="filter-select"
              value={filters.limit}
              onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
        
        <div className="filters-info">
          <span className="info-text">
            Найдено: <strong>{applications.length}</strong> заявок
          </span>
        </div>
      </div>
      
      {/* Таблица заявок */}
      <div className="table-container">
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner large"></div>
            <p>Загрузка заявок...</p>
          </div>
        ) : applications.length > 0 ? (
          <>
            <ApplicationTable 
              applications={applications} 
              onStatusChange={handleStatusChange}
            />
            
            {/* Пагинация */}
            {pagination.pages > 1 && (
              <div className="pagination">
                <button 
                  className="pagination-btn"
                  onClick={() => handleFilterChange('page', filters.page - 1)}
                  disabled={filters.page === 1}
                >
                  ← Назад
                </button>
                
                <div className="pagination-pages">
                  {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                    let pageNum;
                    if (pagination.pages <= 5) {
                      pageNum = i + 1;
                    } else if (filters.page <= 3) {
                      pageNum = i + 1;
                    } else if (filters.page >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      pageNum = filters.page - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        className={`pagination-page ${filters.page === pageNum ? 'active' : ''}`}
                        onClick={() => handleFilterChange('page', pageNum)}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <button 
                  className="pagination-btn"
                  onClick={() => handleFilterChange('page', filters.page + 1)}
                  disabled={filters.page === pagination.pages}
                >
                  Вперед →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>Заявки не найдены</h3>
            <p>Попробуйте изменить параметры фильтрации</p>
          </div>
        )}
      </div>
      
      {/* Модальное окно изменения статуса */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Изменение статуса заявки</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Новый статус</label>
                <select 
                  className="form-select"
                  value={modalData.status}
                  onChange={(e) => setModalData(prev => ({ ...prev, status: e.target.value }))}
                >
                  <option value="">Выберите статус</option>
                  <option value="Новая">Новая</option>
                  <option value="Идет обучение">Идет обучение</option>
                  <option value="Обучение завершено">Обучение завершено</option>
                  <option value="Отклонена">Отклонена</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Комментарий администратора</label>
                <textarea 
                  className="form-textarea"
                  value={modalData.comment}
                  onChange={(e) => setModalData(prev => ({ ...prev, comment: e.target.value }))}
                  placeholder="Укажите причину изменения статуса..."
                  rows="3"
                />
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => setShowModal(false)}
              >
                Отмена
              </button>
              <button 
                className="btn btn-primary"
                onClick={confirmStatusChange}
                disabled={!modalData.status}
              >
                Подтвердить изменение
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;