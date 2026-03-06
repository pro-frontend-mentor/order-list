import {describe, it, expect} from 'vitest'
import {filterOrders} from "../../src/utils/filterOrders.js";

describe('filterOrders', () => {

    const ordersWithDetails = [
        {
            id: 1,
            status: "pending",
            userId: 1,
            user: {id: 1, name: "Иван"},
            items: []
        },
        {
            id: 2,
            status: "delivered",
            userId: 2,
            user: {id: 2, name: "Мария"},
            items: []
        },
        {
            id: 3,
            status: "pending",
            userId: 3,
            user: {id: 3, name: "Алексей"},
            items: []
        }
    ];

    const ordersWithDetailsAddedEmails = [
        {
            id: 1,
            status: "pending",
            userId: 1,
            user: {id: 1, name: "Иван", email: "ivan2.petrov@example.com"},
            items: []
        },
        {
            id: 2,
            status: "delivered",
            userId: 2,
            user: {id: 2, name: "Мария", email: "maria.sidorova@example.com"},
            items: []
        },
        {
            id: 3,
            status: "pending",
            userId: 3,
            user: {id: 3, name: "Алексей", email: "alexey.kozlov@example.com"},
            items: []
        }
    ];

    const ordersWithDetailsNoUserName = [
        {
            id: 1,
            status: "pending",
            userId: 1,
            user: {id: 1},
            items: []
        },
        {
            id: 2,
            status: "delivered",
            userId: 2,
            user: {id: 2},
            items: []
        },
        {
            id: 3,
            status: "pending",
            userId: 3,
            user: {id: 3},
            items: []
        }
    ];

    it('фильтрует по статусу', () => {
        // Случай 1: статус не задан
        const filters = {status: ""}
        const result = filterOrders(ordersWithDetails, filters)
        expect(result).toHaveLength(3)
        expect(result).toEqual(ordersWithDetails)

        // Случай 2: статус delivered
        const filtersDelivered = {status: "delivered"}
        const resultDelivered = filterOrders(ordersWithDetails, filtersDelivered)
        expect(resultDelivered).toHaveLength(1)
        expect(resultDelivered[0].status).toBe('delivered')
        expect(resultDelivered.find(o => o.status === 'pending')).toBeUndefined()

        // Случай 3: статус pending
        const filtersPending = {status: "pending"}
        const resultPending = filterOrders(ordersWithDetails, filtersPending)
        expect(resultPending).toHaveLength(2)
        expect(resultPending[0].status).toBe('pending')
        expect(resultPending[1].status).toBe('pending')
        expect(resultPending.find(o => o.status === 'delivered')).toBeUndefined()
    })
    it('фильтрует по userId', () => {
        // Случай 1: userId не задан
        const filters = {userId: ''}
        const result = filterOrders(ordersWithDetails, filters)
        expect(result).toHaveLength(3)
        expect(result).toEqual(ordersWithDetails)

        // Случай 2: userId равен '1'
        const filtersExistingUser = {userId: '1'}
        const resultExistingUser = filterOrders(ordersWithDetails, filtersExistingUser)
        expect(resultExistingUser).toHaveLength(1)
        expect(resultExistingUser[0].id).toBe(1)

        // Случай 3 : заказ отфильтровался, объекта с userId:2 нету в списке
        expect(resultExistingUser.find(o => o.id === 2)).toBeUndefined()
        expect(resultExistingUser.find(o => o.id === 3)).toBeUndefined()

        // Случай 4: userId не является числом filterOrders
        // сейчас: возвращает пустой массив
        // нужно: оставлять последнее успешное значение, а не массив
        const filtersNaN = {userId: 'ы'}
        const resultNaN = filterOrders(ordersWithDetails, filtersNaN)
        expect(resultNaN).toHaveLength(0)
    })
    it('ищет по search', () => {
        // Случай 1: search совпадает с order.id
        // сейчас: падает так как нет user.email. надо пропускать если name, email отсутствуют
        // нужно: выводить результат одной записи
        const orderIdFilters = {search: '1'}
        expect(() => filterOrders(ordersWithDetails, orderIdFilters)).toThrow(TypeError)

        // Случай 2: search совпадает с user.name
        const orderNameFilters = {search: 'Алексей'}
        const resultNameFilter = filterOrders(ordersWithDetailsAddedEmails, orderNameFilters)
        expect(resultNameFilter).toHaveLength(1)
        expect(resultNameFilter[0].user.name).toBe('Алексей')
        expect(resultNameFilter[0].user.id).toBe(3)

        // Случай 3: search совпадает с неполным user.email (поиск по части строки)
        const orderEmailFilters = {search: 'maria.sidorova@exam'}
        const resultEmailFilter = filterOrders(ordersWithDetailsAddedEmails, orderEmailFilters)
        expect(resultEmailFilter).toHaveLength(1)
        expect(resultEmailFilter[0].user.email).toBe('maria.sidorova@example.com')
        expect(resultEmailFilter[0].id).toBe(2)

        // Случай 4: search совпадает с полным user.email (поиск по полной строке)
        const orderFullEmailFilters = {search: 'maria.sidorova@example.com'}
        const resultFullEmailFilter = filterOrders(ordersWithDetailsAddedEmails, orderFullEmailFilters)
        expect(resultFullEmailFilter).toHaveLength(1)
        expect(resultFullEmailFilter[0].user.email).toBe('maria.sidorova@example.com')
        expect(resultFullEmailFilter[0].id).toBe(2)

        //Случай 5: search совпадает с несколькими полями
        const orderMultipleFilters = {search: '2'}
        const resultMultipleFilter = filterOrders(ordersWithDetailsAddedEmails, orderMultipleFilters)
        expect(resultMultipleFilter).toHaveLength(2)

        expect(resultMultipleFilter.some(o => o.userId === 2)).toBe(true)
        expect(resultMultipleFilter.some(o => o.userId === 1 && o.user.email === 'ivan2.petrov@example.com')).toBe(true)

        // Случай 6: search задан, но не совпадает ни с одним полем. возвращается пустой массив
        const orderDoesNotMatchFilters = {search: 'å'}
        const resultDoesNotMatch = filterOrders(ordersWithDetailsAddedEmails, orderDoesNotMatchFilters)
        expect(resultDoesNotMatch).toHaveLength(0)
    })

    it('обрабатывает граничные случаи по search', () => {
        // Случай 1: order.user отсутствует,
        //сейчас: падает при фильтрации если у order нету name email
        // нужно: фильтр не падает user.name user.email, поля игнорируются если undefined
        const filter = {status: 'pending', userId: '3', search: 'i'}
        expect(() => filterOrders(ordersWithDetailsNoUserName, filter)).toThrow(TypeError)
        // Случай 2: search не зависит от регистра
        const filterCaseInsensitive = {search: 'PeTroV'}
        const resultCaseInsensitive = filterOrders(ordersWithDetailsAddedEmails, filterCaseInsensitive)
        expect(resultCaseInsensitive).toHaveLength(1)
        expect(resultCaseInsensitive[0].user.email).toBe('ivan2.petrov@example.com')
    })
    it('обрабатывает комбинацию фильтров', () => {
        // Случай 1: все фильтры заданы, проходит только подходящий
        const filter = {status: 'pending', userId: '1', search: 'i'}
        const result = filterOrders(ordersWithDetailsAddedEmails, filter)
        expect(result).toHaveLength(1)
        expect(result[0].user.email).toBe('ivan2.petrov@example.com')
        // Случай 2: все фильтры заданы, некоторые пустые, не проходит только один
        const filterPending = {status: 'pending', userId: '', search: ''}
        const resultPending = filterOrders(ordersWithDetails, filterPending)
        expect(resultPending).toHaveLength(2)
        expect(resultPending.some(o => o.user.name === 'Иван')).toBe(true)
        expect(resultPending.some(o => o.user.name === 'Алексей')).toBe(true)
    })
    it('обрабатывает пустые данные', () => {
        // Случай 1: пустой массив заказов - возвращает пустой массив
        const filter = {status: 'pending', userId: '1', search: 'i'}
        const emptyOrders = []
        const resultEmptyOrders = filterOrders(emptyOrders, filter)
        expect(resultEmptyOrders).toHaveLength(0)

        // Случай 2: filters пустой объект - все заказы проходят
        const filterEmpty = {}
        const resultEmptyFilter = filterOrders(ordersWithDetailsAddedEmails, filterEmpty)
        expect(resultEmptyFilter).toHaveLength(3)
        expect(resultEmptyFilter[0].id).toBe(1)
        expect(resultEmptyFilter[1].id).toBe(2)
        expect(resultEmptyFilter[2].id).toBe(3)
    })

})