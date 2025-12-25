
export const formatDate = (dateString) => {
  if (!dateString) return 'Не указана';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};


export const formatPhone = (phone) => {
  if (!phone) return '';
  
  // Удаляем все нецифровые символы
  const cleaned = phone.replace(/\D/g, '');
  
  // Форматируем в нужный формат
  if (cleaned.length === 11) {
    return `8(${cleaned.substring(1, 4)})${cleaned.substring(4, 7)}-${cleaned.substring(7, 9)}-${cleaned.substring(9)}`;
  }
  
  return phone;
};

/**
 * Форматирование ФИО (первая буква заглавная, остальные строчные)
 */
export const formatFullName = (fullName) => {
  if (!fullName) return '';
  
  return fullName
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Форматирование статуса заявки
 */
export const formatApplicationStatus = (status) => {
  const statusMap = {
    'new': 'Новая',
    'in_progress': 'Идет обучение',
    'completed': 'Обучение завершено',
    'rejected': 'Отклонена',
    'Новая': 'Новая',
    'Идет обучение': 'Идет обучение',
    'Обучение завершено': 'Обучение завершено',
    'Отклонена': 'Отклонена'
  };
  
  return statusMap[status] || status;
};

/**
 * Форматирование способа оплаты
 */
export const formatPaymentMethod = (method) => {
  const methodMap = {
    'cash': 'Наличными',
    'phone': 'По номеру телефона'
  };
  
  return methodMap[method] || method;
};

/**
 * Форматирование длинного текста (обрезка с многоточием)
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  
  return text.substring(0, maxLength) + '...';
};

/**
 * Форматирование цены с разделителями тысяч
 */
export const formatPrice = (price) => {
  if (!price && price !== 0) return '—';
  
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0
  }).format(price);
};

/**
 * Форматирование длительности курса
 */
export const formatDuration = (hours) => {
  if (!hours) return '';
  
  const weeks = Math.ceil(hours / 40);
  const months = Math.ceil(hours / 160);
  
  if (hours < 40) {
    return `${hours} час${getRussianPlural(hours, ['', 'а', 'ов'])}`;
  } else if (hours < 160) {
    return `${weeks} недел${getRussianPlural(weeks, ['я', 'и', 'ь'])}`;
  } else {
    return `${months} месяц${getRussianPlural(months, ['', 'а', 'ев'])}`;
  }
};

/**
 * Вспомогательная функция для русских окончаний
 */
const getRussianPlural = (number, forms) => {
  const n = Math.abs(number) % 100;
  const n1 = n % 10;
  
  if (n > 10 && n < 20) return forms[2];
  if (n1 > 1 && n1 < 5) return forms[1];
  if (n1 === 1) return forms[0];
  return forms[2];
};

export default {
  formatDate,
  formatPhone,
  formatFullName,
  formatApplicationStatus,
  formatPaymentMethod,
  truncateText,
  formatPrice,
  formatDuration
};
