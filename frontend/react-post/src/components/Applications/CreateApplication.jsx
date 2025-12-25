import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateApplication = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    course_name: '',
    start_date: '',
    payment_method: 'cash'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Список курсов согласно ТЗ
  const courses = [
    'Основы алгоритмизации и программирования',
    'Основы веб-дизайна',
    'Основы проектирования баз данных'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Форматирование даты
    if (name === 'start_date') {
      const formatted = formatDateInput(value);
      if (formatted !== value) {
        e.target.value = formatted;
      }
    }
  };

  const formatDateInput = (value) => {
    // Форматирование в реальном времени: ДД.ММ.ГГГГ
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length === 0) return '';
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 4) return `${numbers.substring(0, 2)}.${numbers.substring(2, 4)}`;
    if (numbers.length <= 8) return `${numbers.substring(0, 2)}.${numbers.substring(2, 4)}.${numbers.substring(4, 8)}`;
    
    return `${numbers.substring(0, 2)}.${numbers.substring(2, 4)}.${numbers.substring(4, 8)}`;
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Валидация курса
    if (!formData.course_name.trim()) {
      newErrors.course_name = 'Выберите курс';
    }
    
    // Валидация даты
    if (!formData.start_date.trim()) {
      newErrors.start_date = 'Введите дату начала';
    } else if (!/^\d{2}\.\d{2}\.\d{4}$/.test(formData.start_date)) {
      newErrors.start_date = 'Формат: ДД.ММ.ГГГГ';
    } else {
      // Проверка корректности даты
      const parts = formData.start_date.split('.');
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);
      
      const date = new Date(year, month - 1, day);
      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
      ) {
        newErrors.start_date = 'Некорректная дата';
      }
      
      // Дата не может быть в прошлом
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date < today) {
        newErrors.start_date = 'Дата не может быть в прошлом';
      }
    }
    
    // Валидация способа оплаты
    if (!formData.payment_method) {
      newErrors.payment_method = 'Выберите способ оплаты';
    } else if (!['cash', 'phone'].includes(formData.payment_method)) {
      newErrors.payment_method = 'Некорректный способ оплаты';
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
    
    // Имитация отправки заявки
    setTimeout(() => {
      alert('✅ Заявка успешно отправлена на рассмотрение администратору!');
      setIsLoading(false);
      navigate('/applications');
    }, 1500);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">📝 Подача заявки на обучение</h1>
        <p className="page-subtitle">Заполните форму для записи на курс</p>
      </div>
      
      <div className="form-container">
        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-section">
            <h3 className="section-title">Выбор курса</h3>
            
            <div className="form-group">
              <label htmlFor="course_name" className="form-label required">
                Наименование курса
              </label>
              <select
                id="course_name"
                name="course_name"
                value={formData.course_name}
                onChange={handleChange}
                className={`form-select ${errors.course_name ? 'input-error' : ''}`}
                disabled={isLoading}
              >
                <option value="">-- Выберите курс --</option>
                {courses.map((course, index) => (
                  <option key={index} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              {errors.course_name && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.course_name}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-section">
            <h3 className="section-title">Дата начала обучения</h3>
            
            <div className="form-group">
              <label htmlFor="start_date" className="form-label required">
                Желаемая дата начала
              </label>
              <div className="input-with-icon">
                <span className="input-icon">📅</span>
                <input
                  type="text"
                  id="start_date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  className={`form-input ${errors.start_date ? 'input-error' : ''}`}
                  placeholder="ДД.ММ.ГГГГ"
                  maxLength="10"
                  disabled={isLoading}
                />
              </div>
              <div className="form-hint">
                Формат: ДД.ММ.ГГГГ (например: 15.01.2024)
              </div>
              {errors.start_date && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.start_date}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-section">
            <h3 className="section-title">Способ оплаты</h3>
            
            <div className="form-group">
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="payment_method"
                    value="cash"
                    checked={formData.payment_method === 'cash'}
                    onChange={handleChange}
                    className="radio-input"
                    disabled={isLoading}
                  />
                  <span className="radio-custom"></span>
                  <div className="radio-content">
                    <div className="radio-title">💵 Наличными</div>
                    <div className="radio-description">
                      Оплата при заключении договора
                    </div>
                  </div>
                </label>
                
                <label className="radio-label">
                  <input
                    type="radio"
                    name="payment_method"
                    value="phone"
                    checked={formData.payment_method === 'phone'}
                    onChange={handleChange}
                    className="radio-input"
                    disabled={isLoading}
                  />
                  <span className="radio-custom"></span>
                  <div className="radio-content">
                    <div className="radio-title">📱 Переводом по номеру телефона</div>
                    <div className="radio-description">
                      Оплата через СБП или мобильный банк
                    </div>
                  </div>
                </label>
              </div>
              {errors.payment_method && (
                <div className="form-error">
                  <span className="error-icon">❌</span>
                  {errors.payment_method}
                </div>
              )}
            </div>
          </div>
          
          <div className="form-info">
            <div className="info-icon">ℹ️</div>
            <div className="info-content">
              <h4>Важная информация:</h4>
              <ul>
                <li>Заявка будет отправлена на рассмотрение администратору</li>
                <li>После одобрения заявки с вами свяжутся для уточнения деталей</li>
                <li>Оплата производится после подтверждения заявки</li>
                <li>Статус заявки можно отслеживать в личном кабинете</li>
              </ul>
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={() => navigate('/applications')}
              disabled={isLoading}
            >
              Отмена
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Отправка...
                </>
              ) : 'Отправить заявку'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateApplication;