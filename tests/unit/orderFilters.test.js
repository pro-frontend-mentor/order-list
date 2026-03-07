import {describe, it, expect} from 'vitest'
import {createUserOptionsForFilters, hasActiveFilters} from "../../src/utils/components/orderFilters.js";

describe('orderFilters', () => {

    const users = [
        {
            id: 1,
            name: "Иван Петров",
            email: "ivan.petrov@example.com",
            phone: "+7 (999) 123-45-67",
            address: "г. Москва, ул. Ленина, д. 10, кв. 15",
        },
        {
            id: 2,
            name: "Мария Сидорова",
            email: "maria.sidorova@example.com",
            phone: "+7 (999) 234-56-78",
            address: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        },
        {
            id: 3,
            name: "Алексей Козлов",
            email: "alexey.kozlov@example.com",
            phone: "+7 (999) 345-67-89",
            address: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        },
    ]

    const CLIENT_OPTIONS_HEADER = {value: '', label: 'Все клиенты'};


    it('createUserOptionsForFilters возвращает массив с user и label', () => {
        // Случай 1: Возвращает массив с заголовком и пользователями в формате (value, label)
        const result = createUserOptionsForFilters(users)
        expect(result).toHaveLength(4)
        expect(result[0].label).toBe('Все клиенты')
        expect(result[1].value).toBe('1')
        expect(result[1].label).toBe('Иван Петров')
        expect(result[2].value).toBe('2')
        expect(result[2].label).toBe('Мария Сидорова')
        expect(result[3].value).toBe('3')
        expect(result[3].label).toBe('Алексей Козлов')

        // Случай 2: При передаче пустого массива возвращает заголовок
        const resultEmptyArray = createUserOptionsForFilters([])
        expect(resultEmptyArray).toHaveLength(1)
        expect(resultEmptyArray[0]).toEqual(CLIENT_OPTIONS_HEADER)
    })
    it('hasActiveFilters', () => {
        // Случай 1: Все фильтры пустые = false
        const filtersEmpty = {status: "", userId: "", search: ""}
        expect(hasActiveFilters(filtersEmpty)).toBe(false)

        // Случай 2: Статус заполнен = true
        const filtersStatus = {status: "pending", userId: "", search: ""}
        expect(hasActiveFilters(filtersStatus)).toBe(true)

        // Случай 3: userId заполнен = true
        const filtersId = {status: "", userId: "1", search: ""}
        expect(hasActiveFilters(filtersId)).toBe(true)

        // Случай 4: search заполнен = true
        const filtersSearch = {status: "", userId: "", search: "Алексей"}
        expect(hasActiveFilters(filtersSearch)).toBe(true)

        // Случай 5: Все фильтры заполнены = true
        const filtersAll = {status: "pending", userId: "1", search: "Алексей"}
        expect(hasActiveFilters(filtersAll)).toBe(true)

        // Случай 6: status undefined, остальные заполнены = true
        const filtersUndefined = {status: undefined, userId: '1', search: "Алексей"}
        expect(hasActiveFilters(filtersUndefined)).toBe(true)

        // Случай 7: status null, остальные заполнены = true
        const filtersNull = {status: null, userId: '1', search: "Алексей"}
        expect(hasActiveFilters(filtersNull)).toBe(true)

        // Случай 8: Все фильтры falsy (null/undefined) = false
        const filtersAllFalsy = {status: null, userId: undefined, search: undefined}
        expect(hasActiveFilters(filtersAllFalsy)).toBe(false)
    })
})

