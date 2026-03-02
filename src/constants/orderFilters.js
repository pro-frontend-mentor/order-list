// Константы для компонента OrderFilters
import { STATUS_OPTIONS as STATUS_OPTIONS_BASE } from './common.js';

export const FILTER_LABELS = {
  TITLE: 'Фильтры',
  SEARCH: 'Поиск',
  STATUS: 'Статус',
  CLIENT: 'Клиент',
  CLEAR: 'Очистить'
};

export const PLACEHOLDERS = {
  SEARCH: 'Поиск по номеру заказа, клиенту...'
};

export const STATUS_OPTIONS = [
  { value: '', label: 'Все статусы' },
  ...STATUS_OPTIONS_BASE
];

export const CLIENT_OPTIONS_HEADER = { value: '', label: 'Все клиенты' };