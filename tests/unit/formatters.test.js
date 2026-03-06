import {describe, it, expect} from 'vitest'
import {ORDER_STATUS_LABELS, ORDER_STATUSES, PRICE_FORMAT} from "../../src/constants/index.js";
import {formatDate, formatOrderStatus, formatPrice, getStatusColor} from "../../src/utils/formatters.js";


describe('formatters', () => {
    it('formatPrice обрабатывает значения', () => {
        // Случай 1: обычное число форматируется
        const regularValue = formatPrice(1599)
        expect(regularValue).toBe('1 599 ₽')
        // Случай 2: 0 форматируется
        const zeroValue = formatPrice(0)
        expect(zeroValue).toBe('0 ₽')
        // Случай 3: Отрицательное число форматируется
        const negativeNumber = formatPrice(-1599)
        expect(negativeNumber).toBe('-1 599 ₽')
        // Случай 4: Очень большое число форматируется
        const bigNumber = formatPrice(999999999999)
        expect(bigNumber).toBe('999 999 999 999 ₽')
        // Случай 5: (NaN,null,undefined) получаю fallback '0 ₽'
        const nanNumber = formatPrice('some')
        expect(nanNumber).toBe('0 ₽')
        const nullNumber = formatPrice(null)
        expect(nullNumber).toBe('0 ₽')
        const undefinedNumber = formatPrice(undefined)
        expect(undefinedNumber).toBe('0 ₽')
    })

    it('formatDate форматирует дату', () => {

        // Случай 1: Обычная дата- строка форматируется
        const regularDate = '2026-03-06T03:25:27.513Z'
        const regularDateFormat = formatDate(regularDate)
        expect(regularDateFormat).toBe('6 марта 2026 г. в 06:25')

        // Случай 2: Неправильная дата возвращает '-'
        const invalidDate = '2d26-32-348some'
        const invalidDateFormat = formatDate(invalidDate)
        expect(invalidDateFormat).toBe('-')

        // Случай 3: (null/undefined/) обрабатывает ошибку возвращает '-'
        const nullDateFormat = formatDate(null)
        expect(nullDateFormat).toBe('-')
        const undefinedDateFormat = formatDate(undefined)
        expect(undefinedDateFormat).toBe('-')
        const dashDateFormat = formatDate('-')
        expect(dashDateFormat).toBe('-')

        // Случай 4: Разные форматы дат(ISO, timestamp) обрабатываются
        const ISODateFormat = new Date(1709731845123).toISOString()
        const timestamp = 1709731845123
        expect(formatDate(ISODateFormat)).toBe("6 марта 2024 г. в 16:30")
        expect(formatDate(timestamp)).toBe("6 марта 2024 г. в 16:30")
    })
    it('formatOrderStatus возвращает статус заказа', () => {
        // Случай 1: При существующем статусе возвращает label из константы
        const statusPending = ORDER_STATUSES.PENDING
        expect(formatOrderStatus(statusPending)).toBe('Ожидает обработки')
        // Случай 2: При несуществующем статусе возвращает сам статус
        const notExistingStatus = 'not exists'
        expect(formatOrderStatus(notExistingStatus)).toBe('not exists')
        // Случай 3: При (null/undefined) возвращает '-'
        expect(formatOrderStatus(null)).toBe('-')
        expect(formatOrderStatus(undefined)).toBe('-')
    })
    it('getStatusColor возвращает цвет',()=>{
        // Случай 1: Существующий статус возвращает цвет
        expect(getStatusColor(ORDER_STATUSES.PENDING)).toBe('#f59e0b')
        // Случай 2: Несуществующий статус возвращает дефолтный цвет
        expect(getStatusColor('not exists')).toBe('#6b7280')
        // Случай 3: (undefined/null) возвращают дефолтный цвет
        expect(getStatusColor(null)).toBe('#6b7280')
        expect(getStatusColor(undefined)).toBe('#6b7280')
    })
})