export const validateLogin = (login) => {
  if (!login) return 'Логин обязателен';
  if (login.length < 6) return 'Логин должен содержать минимум 6 символов';
  if (!/^[a-zA-Z0-9]+$/.test(login)) return 'Только латинские буквы и цифры';
  return '';
};

/**
 * Валидация пароля (минимум 8 символов)
 */
export const validatePassword = (password) => {
  if (!password) return 'Пароль обязателен';
  if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  return '';
};

/**
 * Валидация ФИО (кириллица и пробелы)
 */
export const validateFullName = (fullName) => {
  if (!fullName) return 'ФИО обязательно';
  if (!/^[а-яА-ЯёЁ\s]+$/.test(fullName)) return 'Только кириллические буквы и пробелы';
  if (fullName.split(' ').length < 2) return 'Введите фамилию и имя';
  return '';
};

/**
 * Валидация телефона (формат: 8(XXX)XXX-XX-XX)
 */
export const validatePhone = (phone) => {
  if (!phone) return 'Телефон обязателен';
  if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(phone)) {
    return 'Формат: 8(XXX)XXX-XX-XX';
  }
  return '';
};

/**
 * Валидация email
 */
export const validateEmail = (email) => {
  if (!email) return 'Email обязателен';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Введите корректный email';
  }
  return '';
};

/**
 * Валидация даты в формате ДД.ММ.ГГГГ
 */
export const validateDate = (dateString) => {
  if (!dateString) return 'Дата обязательна';
  
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(dateString)) {
    return 'Формат: ДД.ММ.ГГГГ';
  }
  
  const parts = dateString.split('.');
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);
  
  const date = new Date(year, month - 1, day);
  
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return 'Некорректная дата';
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (date < today) {
    return 'Дата не может быть в прошлом';
  }
  
  // Проверяем, что дата не дальше чем через год
  const oneYearFromNow = new Date();
  oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);
  
  if (date > oneYearFromNow) {
    return 'Дата не может быть больше чем через год';
  }
  
  return '';
};

/**
 * Валидация курса (не пустое значение)
 */
export const validateCourse = (course) => {
  if (!course) return 'Выберите курс';
  return '';
};

/**
 * Валидация способа оплаты
 */
export const validatePaymentMethod = (method) => {
  if (!method) return 'Выберите способ оплаты';
  if (!['cash', 'phone'].includes(method)) return 'Некорректный способ оплаты';
  return '';
};

/**
 * Валидация отзыва (минимум 10 символов)
 */
export const validateFeedback = (feedback) => {
  if (!feedback) return 'Отзыв обязателен';
  if (feedback.trim().length < 10) return 'Минимум 10 символов';
  if (feedback.trim().length > 1000) return 'Максимум 1000 символов';
  return '';
};

/**
 * Валидация всей формы регистрации
 */
export const validateRegistrationForm = (data) => {
  const errors = {};
  
  errors.login = validateLogin(data.login);
  errors.password = validatePassword(data.password);
  errors.confirmPassword = data.password === data.confirmPassword ? '' : 'Пароли не совпадают';
  errors.full_name = validateFullName(data.full_name);
  errors.phone = validatePhone(data.phone);
  errors.email = validateEmail(data.email);
  
  return errors;
};

/**
 * Валидация формы авторизации
 */
export const validateLoginForm = (data) => {
  const errors = {};
  
  errors.login = validateLogin(data.login);
  errors.password = validatePassword(data.password);
  
  return errors;
};

/**
 * Валидация формы заявки
 */
export const validateApplicationForm = (data) => {
  const errors = {};
  
  errors.course_name = validateCourse(data.course_name);
  errors.start_date = validateDate(data.start_date);
  errors.payment_method = validatePaymentMethod(data.payment_method);
  
  return errors;
};

/**
 * Проверка, есть ли ошибки в объекте errors
 */
export const hasErrors = (errors) => {
  return Object.values(errors).some(error => error !== '');
};

export default {
  validateLogin,
  validatePassword,
  validateFullName,
  validatePhone,
  validateEmail,
  validateDate,
  validateCourse,
  validatePaymentMethod,
  validateFeedback,
  validateRegistrationForm,
  validateLoginForm,
  validateApplicationForm,
  hasErrors
};
