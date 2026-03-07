import {formatPrice} from '../formatters.js';

/**
 * Создает опции для селекта пользователей
 * @returns {Array} Массив опций для селекта
 */
export const createUserOptionsForForms = (users) => {
    if (!Array.isArray(users)) {
        return []
    }
    return users.map(user => ({
        value: user.id.toString(),
        label: `${user.name} (${user.email})`
    }));
};

/**
 * Создает опции для селекта товаров (только в наличии)
 * @returns {Array} Массив опций для селекта
 */
export const createProductOptions = (products) => {
    if (!Array.isArray(products)) {
        return []
    }
    return products
        .filter(p => p.inStock === true)
        .map(product => ({
            value: product.id.toString(),
            label: `${product.name} - ${formatPrice(product.price)}`
        }));
};

/**
 * Вычисляет общую сумму заказа
 * @param {Array} items - Массив товаров в заказе
 * @returns {number} Общая сумма
 */
export const calculateTotalAmount = (items) => {
    if (!Array.isArray(items)) {
        return 0
    }
    return items.reduce((sum, item) => {
        const price = Math.max(0, item.price || 0)
        const quantity = Math.max(0, item.quantity || 0)
        return sum + (price * quantity)
    }, 0);
};

/**
 * Проверяет валидность формы
 * @param {Object} formData - Данные формы
 * @returns {boolean} true если форма валидна
 */
export const validateForm = (formData) => {
    if (!formData || typeof formData !== 'object') {
        return false
    }
    return !!(formData.userId && formData.deliveryAddress && formData.items?.length > 0);
};

/**
 * Добавляет товар в заказ или увеличивает количество существующего
 * @param {Array} currentItems - Текущий список товаров
 * @param {Object} product - Товар для добавления
 * @param {number} quantity - Количество
 * @returns {Array} Обновленный список товаров
 */
export const addItemToOrder = (currentItems, product, quantity) => {
    if (!Array.isArray(currentItems)) {
        return []
    }

    if (!product || !product.id || !product.price || quantity == null || quantity <= 0) {
        return [...currentItems]
    }

    const existingItemIndex = currentItems.findIndex(item => item.productId === product.id);

    if (existingItemIndex >= 0) {
        // Увеличиваем количество существующего товара
        return currentItems.map((item) => {
            if (item.productId === product.id) {
                return {...item, quantity: item.quantity + quantity}
            }
            return item
        })
    } else {
        // Добавляем новый товар
        const newItem = {
            productId: product.id,
            quantity: quantity,
            price: product.price
        };

        return [...currentItems, newItem];
    }
};

/**
 * Удаляет товар из заказа
 * @param {Array} currentItems - Текущий список товаров
 * @param {number} productId - ID товара для удаления
 * @returns {Array} Обновленный список товаров
 */
export const removeItemFromOrder = (currentItems, productId) => {
    if (!Array.isArray(currentItems)) {
        return []
    }
    return currentItems.filter(item => item.productId !== productId);
};

/**
 * Обновляет количество товара в заказе
 * @param {Array} currentItems - Текущий список товаров
 * @param {number} productId - ID товара
 * @param {number} newQuantity - Новое количество
 * @returns {Array} Обновленный список товаров
 */
export const updateItemQuantity = (currentItems, productId, newQuantity) => {
    if (!Array.isArray(currentItems)) {
        return []
    }
    if (newQuantity <= 0) {
        return removeItemFromOrder(currentItems, productId);
    }

    return currentItems.map(item =>
        item.productId === productId
            ? {...item, quantity: newQuantity}
            : item
    );
};