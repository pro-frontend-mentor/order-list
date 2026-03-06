import {
    PRICE_FORMAT,
    DATE_FORMAT,
    ORDER_STATUS_LABELS,
    ORDER_STATUS_COLORS
} from '../constants/common.js';

// Форматирование цены
export const formatPrice = (price) => {
    if (price == null || isNaN(Number(price)) || price === '') {
        return '0 ₽'
    }
    return new Intl.NumberFormat(PRICE_FORMAT.LOCALE, PRICE_FORMAT.OPTIONS).format(price);
};

// Форматирование даты
export const formatDate = (dateString) => {
    if (dateString == null || dateString === '') {
        return '-'
    }
    const date = new Date(dateString)
    if (isNaN(date.getTime())) {
        return '-'
    }
    return new Intl.DateTimeFormat(DATE_FORMAT.LOCALE, DATE_FORMAT.OPTIONS).format(date);
};

// Форматирование статуса заказа
export const formatOrderStatus = (status) => {
    if (status == null || status === '') {
        return '-'
    }
    return ORDER_STATUS_LABELS[status] || status;
};

// Получение цвета статуса для UI
export const getStatusColor = (status) => {
    return ORDER_STATUS_COLORS[status] || '#6b7280';
};