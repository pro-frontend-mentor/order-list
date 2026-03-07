import {describe, it, expect} from 'vitest'
import {
    addItemToOrder,
    calculateTotalAmount,
    createProductOptions,
    createUserOptionsForForms, removeItemFromOrder, updateItemQuantity, validateForm
} from "../../src/utils/components/orderForm.js";

const users = [
    {
        id: 1,
        name: "Алексей Козлов",
        email: "alexey.kozlov@example.com",
        phone: "+7 (999) 345-67-89",
        address: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
    },
    {
        id: 2,
        name: "Елена Волкова",
        email: "elena.volkova@example.com",
        phone: "+7 (999) 456-78-90",
        address: "г. Екатеринбург, ул. Малышева, д. 33, кв. 7",
    },
    {
        id: 3,
        name: "Дмитрий Морозов",
        email: "dmitry.morozov@example.com",
        phone: "+7 (999) 567-89-01",
        address: "г. Казань, ул. Баумана, д. 18, кв. 12",
    },
]

const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 89990,
        category: "Электроника",
        description: "Смартфон Apple iPhone 15 Pro 128GB",
        image: "https://example.com/iphone15pro.jpg",
        inStock: false,
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 79990,
        category: "Электроника",
        description: "Смартфон Samsung Galaxy S24 256GB",
        image: "https://example.com/galaxys24.jpg",
        inStock: true,
    },
    {
        id: 3,
        name: "MacBook Air M3",
        price: 129990,
        category: "Компьютеры",
        description: "Ноутбук Apple MacBook Air 13 M3 256GB",
        image: "https://example.com/macbookair.jpg",
        inStock: true,
    },
]
const productsOutOfStock = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 89990,
        category: "Электроника",
        description: "Смартфон Apple iPhone 15 Pro 128GB",
        image: "https://example.com/iphone15pro.jpg",
        inStock: false,
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 79990,
        category: "Электроника",
        description: "Смартфон Samsung Galaxy S24 256GB",
        image: "https://example.com/galaxys24.jpg",
        inStock: false,
    },
    {
        id: 3,
        name: "MacBook Air M3",
        price: 129990,
        category: "Компьютеры",
        description: "Ноутбук Apple MacBook Air 13 M3 256GB",
        image: "https://example.com/macbookair.jpg",
        inStock: false,
    },
]
const productsWithoutInStock = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 89990,
        category: "Электроника",
        description: "Смартфон Apple iPhone 15 Pro 128GB",
        image: "https://example.com/iphone15pro.jpg",
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 79990,
        category: "Электроника",
        description: "Смартфон Samsung Galaxy S24 256GB",
        image: "https://example.com/galaxys24.jpg",
        inStock: true,
    },
    {
        id: 3,
        name: "MacBook Air M3",
        price: 129990,
        category: "Компьютеры",
        description: "Ноутбук Apple MacBook Air 13 M3 256GB",
        image: "https://example.com/macbookair.jpg",
    },
]

const items = [
    {productId: 1, quantity: 1, price: 89990},
    {productId: 4, quantity: 2, price: 24990}
]
const itemsNegativeQuantity = [
    {productId: 1, quantity: -1, price: -89990},
    {productId: 4, quantity: 2, price: -24990}
]
const itemsZeroQuantity = [
    {productId: 1, quantity: 0, price: 89990},
    {productId: 4, quantity: 0, price: 24990}
]
const itemsZeroPrice = [
    {productId: 1, quantity: 1, price: 0},
    {productId: 4, quantity: 1, price: 0}
]
const itemsSingle = [{productId: 1, quantity: 3, price: 5000}]
const itemsMixed = [
    {productId: 1, quantity: 2, price: 0},
    {productId: 2, quantity: 1, price: 1000}
]

const formDataFulfilled = {
    userId: '1',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: 'pending',
    items: items
}
const formDataNoId = {
    userId: null,
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: 'pending',
    items: items
}
const formDataNoDeliveryAddress = {
    userId: '1',
    deliveryAddress: null,
    status: 'pending',
    items: items
}
const formDataNoStatus = {
    userId: '1',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: null,
    items: items
}
const formDataNoItems = {
    userId: '1',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: 'pending',
    items: undefined
}
const formDataItemsArray = {
    userId: '1',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: 'pending',
    items: []
}
const formDataItemsObj = {
    userId: '1',
    deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
    status: 'pending',
    items: {}
}
const formDataNoItemsNoDelivery = {
    userId: '1',
    status: 'pending',
}

const currentItems = [
    {productId: 1, quantity: 2, price: 89990},
    {productId: 4, quantity: 1, price: 24990},
    {productId: 2, quantity: 1, price: 79990}
]

const productExisting = {
    id: 1,
    name: "iPhone 15 Pro",
    price: 89990,
    category: "Электроника",
    description: "Смартфон Apple iPhone 15 Pro 128GB",
    image: "https://example.com/iphone15pro.jpg",
    inStock: false,
}

const productNew = {
    id: 3,
    name: "MacBook Air M3",
    price: 129990,
    category: "Компьютеры",
    description: "Ноутбук Apple MacBook Air 13 M3 256GB",
    image: "https://example.com/macbookair.jpg",
    inStock: true,
}


const EMPTY_ARRAY = []

describe('orderForm', () => {
    it('createUserOptionsForForms форматирует пользователей', () => {
        // Случай 1: получение верных данных с верной структурой
        const result = createUserOptionsForForms(users)
        expect(result).toHaveLength(3)
        result.forEach(option => {
            expect(option).toHaveProperty('value')
            expect(option).toHaveProperty('label')
        })
        expect(result[0].label).toBe('Алексей Козлов (alexey.kozlov@example.com)')
        expect(result[0].value).toBe('1')
        expect(result[1].label).toBe('Елена Волкова (elena.volkova@example.com)')
        expect(result[1].value).toBe('2')
        expect(result[2].label).toBe('Дмитрий Морозов (dmitry.morozov@example.com)')
        expect(result[2].value).toBe('3')

        // Случай 2: пустой массив users = возвращает пустой массив
        expect(createUserOptionsForForms([])).toEqual(EMPTY_ARRAY)

        // Случай 3: (null, undefined, '',1) = возвращает пустой массив
        expect(createUserOptionsForForms(null)).toEqual(EMPTY_ARRAY)
        expect(createUserOptionsForForms(undefined)).toEqual(EMPTY_ARRAY)
        expect(createUserOptionsForForms('')).toEqual(EMPTY_ARRAY)
        expect(createUserOptionsForForms(1)).toEqual(EMPTY_ARRAY)
    })
    it('createProductOptions создает опции товаров', () => {
        // Случай 1: возвращает только товары inStock c с нужным форматом
        const inStockResult = createProductOptions(products)
        expect(inStockResult).toHaveLength(2)
        inStockResult.forEach(option => {
            expect(option).toHaveProperty('value')
            expect(option).toHaveProperty('label')
        })
        expect(inStockResult[0].value).toBe('2')
        expect(inStockResult[0].label).toBe('Samsung Galaxy S24 - 79 990 ₽')
        expect(inStockResult[1].value).toBe('3')
        expect(inStockResult[1].label).toBe('MacBook Air M3 - 129 990 ₽')

        // Случай 2: На все товары (inStock: false) возвращает пустой массив
        expect(createProductOptions(productsOutOfStock)).toEqual(EMPTY_ARRAY)

        // Случай 3: товар без поля inStock отфильтровывается
        const resultWithoutInStock = createProductOptions(productsWithoutInStock)
        expect(resultWithoutInStock).toHaveLength(1)
        expect(resultWithoutInStock[0].value).toBe('2')
        expect(resultWithoutInStock[0].label).toBe('Samsung Galaxy S24 - 79 990 ₽')

        // Случай 4: пустой массив products возвращает пустой массив
        expect(createProductOptions([])).toEqual(EMPTY_ARRAY)

        // Случай 5: (null, undefined, '',1) возвращает пустой массив
        expect(createProductOptions(null)).toEqual(EMPTY_ARRAY)
        expect(createProductOptions(undefined)).toEqual(EMPTY_ARRAY)
        expect(createProductOptions('')).toEqual(EMPTY_ARRAY)
        expect(createProductOptions(1)).toEqual(EMPTY_ARRAY)
    })
    it('calculateTotalAmount вычисляет общую сумму заказа', () => {
        // Случай 1: положительный quantity и положительный price возвращает правильный результат
        expect(calculateTotalAmount(items)).toBe(139970)

        // Случай 2: отрицательный quantity и отрицательный price возвращает 0
        expect(calculateTotalAmount(itemsNegativeQuantity)).toBe(0)

        // Случай 3: один item возвращает корректную сумму
        expect(calculateTotalAmount(itemsSingle)).toBe(15000)

        // Случай 4: один item нормальный, другой с price=0 возвращает корректную сумму
        expect(calculateTotalAmount(itemsMixed)).toBe(1000)

        // Случай 5: quantity=0 возвращает 0
        expect(calculateTotalAmount(itemsZeroQuantity)).toBe(0)

        // Случай 6: 0 price=0 возвращает 0
        expect(calculateTotalAmount(itemsZeroPrice)).toBe(0)

        // Случай 7: пустой массив items возвращает 0
        expect(calculateTotalAmount([])).toBe(0)

        // Случай 8: (null, undefined, '', 1) возвращает пустой массив
        expect(calculateTotalAmount(null)).toBe(0)
        expect(calculateTotalAmount(undefined)).toBe(0)
        expect(calculateTotalAmount('')).toBe(0)
        expect(calculateTotalAmount(1)).toBe(0)
    })
    it('validateForm проверяет валидность формы', () => {
        // Случай 1: все поля заполнены возвращает true
        expect(validateForm(formDataFulfilled)).toBe(true)

        // Случай 2: нет (userId,deliveryAddress,items) возвращает false
        expect(validateForm(formDataNoId)).toBe(false)
        expect(validateForm(formDataNoDeliveryAddress)).toBe(false)
        expect(validateForm(formDataNoItems)).toBe(false)

        // Случай 3: нет (deliveryAddress, items) возвращает false
        expect(validateForm(formDataNoItemsNoDelivery)).toBe(false)

        // Случай 4: нет статуса возвращает true
        expect(validateForm(formDataNoStatus)).toBe(true)

        // Случай 5: передача ([],{}) в items возвращает false
        expect(validateForm(formDataItemsArray)).toBe(false)
        expect(validateForm(formDataItemsObj)).toBe(false)

        // Случай 6: передача({},[]) возвращает false
        expect(validateForm({})).toBe(false)
        expect(validateForm([])).toBe(false)

        // Случай 7: (null, undefined, '', 1) возвращает false
        expect(validateForm(null)).toBe(false)
        expect(validateForm(undefined)).toBe(false)
        expect(validateForm('')).toBe(false)
        expect(validateForm(1)).toBe(false)
    })
    it('addItemToOrder добавляет товар в заказ или увеличивает сушествующий', () => {
        // Случай 1: добавление к сушествующему товару
        const resultUpdate = addItemToOrder(currentItems, productExisting, 3)
        expect(resultUpdate).toHaveLength(3)
        resultUpdate.forEach(product => {
            expect(product).toHaveProperty('productId')
            expect(product).toHaveProperty('quantity')
            expect(product).toHaveProperty('price')
        })
        expect(resultUpdate[0].quantity).toBe(5)
        expect(resultUpdate).not.toBe(currentItems)

        // Случай 2: добавление несуществующего товара
        const resultAddNew = addItemToOrder(currentItems, productNew, 3)
        expect(resultAddNew).toHaveLength(4)
        resultAddNew.forEach(product => {
            expect(product).toHaveProperty('productId')
            expect(product).toHaveProperty('quantity')
            expect(product).toHaveProperty('price')
        })
        expect(resultAddNew[3].productId).toBe(3)
        expect(resultAddNew[3].quantity).toBe(3)
        expect(resultAddNew[3].price).toBe(129990)

        // Случай 3: проверка имутабельности при обновлении
        const currentImmutableItems = [{productId: 4, quantity: 1, price: 24990},]
        const productImmutable = {id: 2, price: 79990}

        const resultImmutable = addItemToOrder(currentImmutableItems, productImmutable, 2)

        expect(resultImmutable).not.toBe(currentImmutableItems)
        expect(currentImmutableItems).toHaveLength(1)
        expect(currentImmutableItems[0].quantity).toBe(1)

        expect(resultImmutable).toHaveLength(2)
        expect(resultImmutable[1]).toBeDefined()
        expect(resultImmutable[1].quantity).toBe(2)

        // Случай 4: проверка имутабельности при currentItems = []
        const resultNewImmutable = addItemToOrder(EMPTY_ARRAY, productImmutable, 1)
        expect(resultNewImmutable).toEqual([{productId: 2, quantity: 1, price: 79990}])
        expect(resultNewImmutable).not.toBe(EMPTY_ARRAY)

        // Случай 5: передача ([]) в currentItems  возвращает новый продукт
        const resultNewItem = addItemToOrder([], productNew, 3)
        expect(resultNewItem).toEqual([{productId: 3, quantity: 3, price: 129990}])

        // Случай 6: передача ([]) в product возвращает currentItems
        const resultCurrentItems = addItemToOrder(currentItems, [], 3)
        expect(resultCurrentItems).toEqual(currentItems)

        // Случай 7: передача (0) в quantity вернет currenItems
        expect(addItemToOrder(currentItems, productNew, 0)).toEqual(currentItems)

        // Случай 7: (null, undefined, '')в (product, quantity) возвращает currentItems
        const problems = [null, undefined, '']
        problems.forEach(problem => {
            expect(addItemToOrder(currentItems, productNew, problem)).toEqual(currentItems)
            expect(addItemToOrder(currentItems, problem, 1)).toEqual(currentItems)
        })
    })
    it('removeItemsFromOrder удаляет товар из списка', () => {
        // Случай 1: удаление существующего id возвращает новый список
        expect(removeItemFromOrder(items, 1)).toEqual([{productId: 4, quantity: 2, price: 24990}])

        // Случай 2: удаление несуществующего id возвращает неизмененый список
        expect(removeItemFromOrder(items, 33)).toEqual([
            {productId: 1, quantity: 1, price: 89990},
            {productId: 4, quantity: 2, price: 24990}
        ])

        // Случай 3: возвращение имутабельного значения
        const resultImmutableDelete = removeItemFromOrder(items, 1)
        expect(items).toHaveLength(2)
        expect(resultImmutableDelete).not.toBe(items)
        const resultImmutableReturn = removeItemFromOrder(items, 333)
        expect(items).toHaveLength(2)
        expect(resultImmutableReturn).not.toBe(items)
        const resultImmutableError = removeItemFromOrder(items, null)
        expect(items).toHaveLength(2)
        expect(resultImmutableError).not.toBe(items)

        // Случай 4: отправка ({},null, undefined, '', 1) в currentItems  возвращает []
        const problemsCurrentItems = [{}, null, undefined, '', 1]
        problemsCurrentItems.forEach(problem => {
            expect(removeItemFromOrder(problem, 1)).toEqual(EMPTY_ARRAY)
        })
        // Случай 5: currentItems = []  возвращает пустой массив
        expect(removeItemFromOrder([], 1)).toEqual([])
        expect(removeItemFromOrder([], null)).toEqual([])
        // Случай 5: отправка (null, undefined, '', 1) в productId возвращает currentItems
        const problemsProductId = [null, undefined, '', [], {}]
        problemsProductId.forEach(problem => {
            expect(removeItemFromOrder(items, problem)).toEqual(items)
        })
        // Случай 6: отправка всех невалидных значений возвращает []
        problemsProductId.forEach(problem => {
            expect(removeItemFromOrder(problem, problem)).toEqual([])
        })
    })
    it('updateItemQuantity обновляет количество товара в заказе', () => {
        // Случай 1: товар обновляет quantity
        const itemsCopy1 = [...items]
        const resultUpdateQuantity = updateItemQuantity(itemsCopy1, 1, 44)
        expect(resultUpdateQuantity).toEqual([{productId: 1, quantity: 44, price: 89990},
            {productId: 4, quantity: 2, price: 24990}])
        expect(resultUpdateQuantity).not.toBe(itemsCopy1)
        expect(itemsCopy1[0].quantity).toBe(1)
        // Случай 2: товар удаляется при quantity = (0, -0,-44, -Infinity)
        const casesDelete = [0, -0, -44, -Infinity]
        casesDelete.forEach(delCase => {
            const itemsCopy = [...items]
            const result = updateItemQuantity(itemsCopy, 1, delCase)
            expect(result).toEqual([{productId: 4, quantity: 2, price: 24990}])
            expect(itemsCopy).toHaveLength(2)
        })

        // Случай 3: productId нету в items возвращается items
        const itemsCopy3 = [...items]
        const resultNoId = updateItemQuantity(itemsCopy3, 33, 3)
        expect(resultNoId).toEqual(itemsCopy3)
        expect(resultNoId).not.toBe(itemsCopy3)
        expect(itemsCopy3).toHaveLength(2)

        // Случай 4: пустой массив currentItems возвращает пустой массив
        expect(updateItemQuantity([], 1, 5)).toEqual([])

        // Случай 5: невалидный currentItems возвращает []
        expect(updateItemQuantity(null, 1, 5)).toEqual([])
        expect(updateItemQuantity(undefined, 1, 5)).toEqual([])
    })
})

// createUserOptionsForForms:
//     Формат опций (value, label с email)
// Пустой массив users → пустой массив
// createProductOptions:
//     Только товары inStock → возвращаются
// Товары не inStock → отфильтровываются
// Формат опций (value, label с ценой)
// Пустой массив products → пустой массив
// calculateTotalAmount:
//     Обычные items → сумма корректна
// Пустой массив → 0
// Один item → корректная сумма
// Несколько items → корректная сумма
// quantity = 0 → не учитывается
// price = 0 → учитывается
// validateForm:
//     Все поля заполнены → true
// Нет userId → false
// Нет deliveryAddress → false
// Пустой items → false
// Комбинации пустых полей → false
// addItemToOrder:
//     Новый товар → добавляется
// Существующий товар → увеличивается quantity
// quantity > 1 → корректно увеличивается
// Иммутабельность (новый массив)
// removeItemFromOrder:
//     Существующий товар → удаляется
// Несуществующий товар → массив без изменений
// Иммутабельность
// updateItemQuantity:
//     quantity > 0 → обновляется
// quantity = 0 → товар удаляется
// quantity < 0 → товар удаляется
// Несуществующий товар → массив без изменений
// Иммутабельность