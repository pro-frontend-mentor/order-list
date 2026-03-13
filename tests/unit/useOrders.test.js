import {describe, it, expect} from 'vitest'
import {renderHook} from '@testing-library/react'
import {useOrders} from '../../src/hooks/useOrders.js'
import {act} from "react";

const orders = [
    {
        id: 1,
        userId: 1,
        orderDate: "2024-02-10T10:30:00Z",
        status: "delivered",
        totalAmount: 114980,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 4, quantity: 1, price: 24990},
        ],
    },
    {
        id: 2,
        userId: 1,
        orderDate: "2024-02-12T14:15:00Z",
        status: "processing",
        totalAmount: 129990,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [{productId: 3, quantity: 1, price: 129990}],
    },
    {
        id: 3,
        userId: 2,
        orderDate: "2024-02-08T16:45:00Z",
        status: "shipped",
        totalAmount: 109980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 2, quantity: 1, price: 79990},
            {productId: 7, quantity: 1, price: 29990},
        ],
    },
    {
        id: 4,
        userId: 3,
        orderDate: "2024-02-11T09:20:00Z",
        status: "delivered",
        totalAmount: 74980,
        deliveryAddress: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        items: [
            {productId: 6, quantity: 1, price: 39990},
            {productId: 8, quantity: 1, price: 34990},
        ],
    },
    {
        id: 5,
        userId: 2,
        orderDate: "2024-02-13T11:00:00Z",
        status: "pending",
        totalAmount: 69980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 9, quantity: 1, price: 54990},
            {productId: 10, quantity: 1, price: 14990},
        ],
    },
    {
        id: 6,
        userId: 4,
        orderDate: "2024-02-09T13:30:00Z",
        status: "delivered",
        totalAmount: 49980,
        deliveryAddress: "г. Екатеринбург, ул. Малышева, д. 33, кв. 7",
        items: [{productId: 4, quantity: 2, price: 24990}],
    },
    {
        id: 7,
        userId: 5,
        orderDate: "2024-02-14T08:45:00Z",
        status: "processing",
        totalAmount: 169970,
        deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 2, quantity: 1, price: 79990},
        ],
    },
    {
        id: 8,
        userId: 3,
        orderDate: "2024-02-07T15:20:00Z",
        status: "cancelled",
        totalAmount: 69990,
        deliveryAddress: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        items: [{productId: 5, quantity: 1, price: 69990}],
    },
    {
        id: 9,
        userId: 4,
        orderDate: "2024-02-12T17:10:00Z",
        status: "shipped",
        totalAmount: 94980,
        deliveryAddress: "г. Екатеринбург, ул. Малышева, д. 33, кв. 7",
        items: [
            {productId: 6, quantity: 1, price: 39990},
            {productId: 9, quantity: 1, price: 54990},
        ],
    },
    {
        id: 10,
        userId: 5,
        orderDate: "2024-02-06T12:00:00Z",
        status: "delivered",
        totalAmount: 44980,
        deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
        items: [
            {productId: 7, quantity: 1, price: 29990},
            {productId: 10, quantity: 1, price: 14990},
        ],
    },
];

const ordersUUID = [
    {
        id: 'a3f7e2c9-18b4-52cd',
        userId: 1,
        orderDate: "2024-02-10T10:30:00Z",
        status: "delivered",
        totalAmount: 114980,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 4, quantity: 1, price: 24990},
        ],
    },
    {
        id: 'b8c4d1e6-29a5-63ef',
        userId: 1,
        orderDate: "2024-02-12T14:15:00Z",
        status: "processing",
        totalAmount: 129990,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [{productId: 3, quantity: 1, price: 129990}],
    },
    {
        id: 'c9d5e2f7-3ab6-74gh',
        userId: 2,
        orderDate: "2024-02-08T16:45:00Z",
        status: "shipped",
        totalAmount: 109980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 2, quantity: 1, price: 79990},
            {productId: 7, quantity: 1, price: 29990},
        ],
    },
    {
        id: 'd1e6f3a8-4bc7-85ij',
        userId: 3,
        orderDate: "2024-02-11T09:20:00Z",
        status: "delivered",
        totalAmount: 74980,
        deliveryAddress: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        items: [
            {productId: 6, quantity: 1, price: 39990},
            {productId: 8, quantity: 1, price: 34990},
        ],
    },
    {
        id: 'e2f7a4b9-5cd8-96kl',
        userId: 2,
        orderDate: "2024-02-13T11:00:00Z",
        status: "pending",
        totalAmount: 69980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 9, quantity: 1, price: 54990},
            {productId: 10, quantity: 1, price: 14990},
        ],
    },
    {
        id: 'f3a8b5c1-6de9-07mn',
        userId: 4,
        orderDate: "2024-02-09T13:30:00Z",
        status: "delivered",
        totalAmount: 49980,
        deliveryAddress: "г. Екатеринбург, ул. Малышева, д. 33, кв. 7",
        items: [{productId: 4, quantity: 2, price: 24990}],
    },
    {
        id: 'a4b9c2d3-7ef0-18op',
        userId: 5,
        orderDate: "2024-02-14T08:45:00Z",
        status: "processing",
        totalAmount: 169970,
        deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 2, quantity: 1, price: 79990},
        ],
    },
    {
        id: 'b5c1d4e5-8fa1-29qr',
        userId: 3,
        orderDate: "2024-02-07T15:20:00Z",
        status: "cancelled",
        totalAmount: 69990,
        deliveryAddress: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        items: [{productId: 5, quantity: 1, price: 69990}],
    },
    {
        id: 'c6d2e5f6-9gb2-3ast',
        userId: 4,
        orderDate: "2024-02-12T17:10:00Z",
        status: "shipped",
        totalAmount: 94980,
        deliveryAddress: "г. Екатеринбург, ул. Малышева, д. 33, кв. 7",
        items: [
            {productId: 6, quantity: 1, price: 39990},
            {productId: 9, quantity: 1, price: 54990},
        ],
    },
    {
        id: 'd7e3f6a7-0hc3-4buv',
        userId: 5,
        orderDate: "2024-02-06T12:00:00Z",
        status: "delivered",
        totalAmount: 44980,
        deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
        items: [
            {productId: 7, quantity: 1, price: 29990},
            {productId: 10, quantity: 1, price: 14990},
        ],
    },
];

const invalidOrders = [
    {
        id: 1,
        userId: 1,
        orderDate: "2024-02-10T10:30:00Z",
        totalAmount: 114980,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 4, quantity: 1, price: 24990},
        ],
    },
    {
        totalAmount: 129990,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [{productId: 3, quantity: 1, price: 129990}],
    },
    {
        id: 3,
        userId: 2,
        orderDate: "2024-02-08T16:45:00Z",
        status: "shipped",
        totalAmount: 109980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: {},
    },
    {
        id: null,
        userId: undefined,
        orderDate: "2024-02-11T09:20:00Z",
        status: "delivered",
        totalAmount: 74980,
        deliveryAddress: "г. Новосибирск, ул. Красный проспект, д. 5, кв. 22",
        items: [
            {productId: 6, quantity: null, price: 39990},
            {productId: 8, quantity: 1, price: 34990},
        ],
    },
    {
        id: 5,
        userId: 2,
        orderDate: "2024-02-13T11:00:00Z",
        status: "pending",
        totalAmount: null,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 9, quantity: 1, price: 54990},
            {productId: 10, quantity: 1, price: 14990},
        ],
    },

];


const newFormOrder = {
    userId: '3',
    deliveryAddress: 'г. Санкт-Петербург, пр. Невский, д. 25, кв. 8',
    status: 'pending',
    items: [
        {productId: 2, quantity: 1, price: 79990},
        {productId: 7, quantity: 1, price: 29990},
    ]
}

const ordersSlice = [
    {
        id: 1,
        userId: 1,
        orderDate: "2024-02-10T10:30:00Z",
        status: "delivered",
        totalAmount: 114980,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [
            {productId: 1, quantity: 1, price: 89990},
            {productId: 4, quantity: 1, price: 24990},
        ],
    },
    {
        id: 2,
        userId: 1,
        orderDate: "2024-02-12T14:15:00Z",
        status: "processing",
        totalAmount: 129990,
        deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
        items: [{productId: 3, quantity: 1, price: 129990}],
    }, {
        id: 3,
        userId: 2,
        orderDate: "2024-02-08T16:45:00Z",
        status: "shipped",
        totalAmount: 109980,
        deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
        items: [
            {productId: 2, quantity: 1, price: 79990},
            {productId: 7, quantity: 1, price: 29990},
        ],
    },]

describe('useOrders unit тесты', () => {
    describe('useOrders инициализизрует orders', () => {
        it('создает правильное состояние', () => {
            const {result} = renderHook(() => useOrders(orders))
            expect(result.current.orders).toHaveLength(10)
        })
        it('создает пустой массив при передаче ([])', () => {
            const {result} = renderHook(() => useOrders([]))
            expect(result.current.orders).toEqual([])
        })
        it('фильтрует неполные состояния', () => {
            const resultState = [{
                id: 1,
                userId: 1,
                orderDate: '2024-02-10T10:30:00Z',
                totalAmount: 114980,
                deliveryAddress: 'г. Москва, ул. Ленина, д. 10, кв. 15',
                items: [
                    {productId: 1, quantity: 1, price: 89990},
                    {productId: 4, quantity: 1, price: 24990}
                ]
            },
                {
                    id: 5,
                    userId: 2,
                    orderDate: '2024-02-13T11:00:00Z',
                    status: 'pending',
                    totalAmount: null,
                    deliveryAddress: 'г. Санкт-Петербург, пр. Невский, д. 25, кв. 8',
                    items: [
                        {productId: 9, quantity: 1, price: 54990},
                        {productId: 10, quantity: 1, price: 14990}
                    ]
                }]
            const {result} = renderHook(() => useOrders(invalidOrders))
            expect(result.current.orders).toEqual(resultState)
        })
        it('заменяет ошибочное состояние на default', () => {
            const problems = [{}, null, undefined, '', 1]
            problems.forEach(problem => {
                const {result} = renderHook(() => useOrders(problem))
                expect(result.current.orders).toEqual(orders)
            })
        })
    })

    describe('createOrder создает заказ', () => {
        it('Создает заказ нужного формата', () => {
            const {result} = renderHook(() => useOrders(orders))

            act(() => {
                result.current.createOrder(newFormOrder)
            })
            const createdOrder = result.current.orders[10]
            expect(result.current.orders).toHaveLength(11)

            expect(createdOrder.id.split('-')).toHaveLength(3)

            const parsedDate = result.current.orders[10].orderDate
            expect(Date.parse(parsedDate)).not.toBeNaN()
            expect(new Date(parsedDate).toISOString()).toBe(parsedDate)

            expect(createdOrder.status).toBe('pending')
            expect(result.current.orders[10].totalAmount).toBe(109980)
            expect(createdOrder.userId).toBe('3')
            expect(createdOrder.deliveryAddress).toBe('г. Санкт-Петербург, пр. Невский, д. 25, кв. 8')
            expect(createdOrder.items).toHaveLength(2)
            expect(createdOrder.items).toEqual([
                {productId: 2, quantity: 1, price: 79990},
                {productId: 7, quantity: 1, price: 29990}
            ])
            expect(createdOrder).not.toBe(newFormOrder)
        })
        it('выходит при передаче ({})', () => {
            const {result} = renderHook(() => useOrders(orders))

            act(() => {
                result.current.createOrder({})
            })
            expect(result.current.orders).toEqual(orders)
        })
        it('выходит при передаче (null, undefined, "", 1)', () => {
            const {result} = renderHook(() => useOrders(orders))
            const problems = [null, undefined, '', 1]
            problems.forEach(problem => {
                act(() => result.current.createOrder(problem))
                expect(result.current.orders).toEqual(orders)
            })
        })
    })

    describe('updateOrder обновляет заказ', () => {
        it('не мутирует исходный массив', () => {
            const ordersCopy = [...orders]
            const {result} = renderHook(() => useOrders(ordersCopy))
            expect(result.current.orders).not.toBe(ordersCopy)
            expect(result.current.orders).toEqual(ordersCopy)
        })

        it('обновляет существующий заказ с валидными данными, не мутирует', () => {
            const newOrder = {
                userId: 5,
                deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
                status: 'pending',
                items: [
                    {productId: 7, quantity: 1, price: 29990},
                    {productId: 10, quantity: 1, price: 14990},
                ]
            }
            const {result} = renderHook(() => useOrders(orders))
            act(() => {
                result.current.updateOrder(1, newOrder)
            })
            expect(result.current.orders).toHaveLength(10)

            const updatedOrder = result.current.orders[0]
            expect(updatedOrder.userId).toBe(5)
            expect(updatedOrder.deliveryAddress).toBe('г. Казань, ул. Баумана, д. 18, кв. 12')
            expect(updatedOrder.status).toBe('pending')
            expect(updatedOrder.totalAmount).toBe(44980)
            expect(updatedOrder.items).toEqual([
                {productId: 7, quantity: 1, price: 29990},
                {productId: 10, quantity: 1, price: 14990},
            ])
            const restUpdatedOrder = result.current.orders.slice(1)
            const initialOrder = orders.slice(1)
            expect(restUpdatedOrder).toEqual(initialOrder)
        })
        it('обновляет существующий заказ с id формата uuid(первые 1 блока)',()=>{
            // a3f7e2c9-18b4-52cd
            const newOrder = {
                userId: 5,
                deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
                status: 'pending',
                items: [
                    {productId: 7, quantity: 1, price: 29990},
                    {productId: 10, quantity: 1, price: 14990},
                ]
            }
            // const updatedOrder = {
            //     id: 'a3f7e2c9-18b4-52cd',
            //     userId: 1,
            //     orderDate: "2024-02-10T10:30:00Z",
            //     status: "delivered",
            //     totalAmount: 114980,
            //     deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
            //     items: [
            //         {productId: 1, quantity: 1, price: 89990},
            //         {productId: 4, quantity: 1, price: 24990},
            //     ],
            // }
            const {result} = renderHook(() => useOrders(ordersUUID))
            act(()=>{
                result.current.updateOrder('a3f7e2c9-18b4-52cd',newOrder)
            })
            expect(result.current.orders[0].userId).toBe(5)
            expect(result.current.orders[0].deliveryAddress).toBe("г. Казань, ул. Баумана, д. 18, кв. 12")
            expect(result.current.orders[0].status).toBe('pending')
            expect(result.current.orders[0].totalAmount).toBe(44980)
        })
        it('при отсутствии items не пересчитывает totalAmount', () => {
            const newOrder = {
                userId: 5,
                deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
                status: 'pending',
            }
            const {result} = renderHook(() => useOrders(orders))
            act(() => result.current.updateOrder(1, newOrder))
            const updatedOrder = result.current.orders[0]
            const initialOrder = orders[0]
            expect(updatedOrder.totalAmount).toBe(initialOrder.totalAmount)
            expect(updatedOrder.items).toEqual(initialOrder.items)

            expect(updatedOrder.userId).toBe(5)
            expect(updatedOrder.deliveryAddress).toBe("г. Казань, ул. Баумана, д. 18, кв. 12")
            expect(updatedOrder.status).toBe('pending')
        })
        it('при несуществующем orderId ничего не меняет', () => {
            const newOrder = {
                userId: 5,
                deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
                status: 'pending',
            }
            const {result} = renderHook(() => useOrders(orders))
            act(() => result.current.updateOrder(99, newOrder))
            expect(result.current.orders).toEqual(orders)
        })
        it('при передаче {}, [] null, undefined, "", в orderId не меняет массив и выходит', () => {
            const newOrder = {
                userId: 5,
                deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
                status: 'pending',
            }

            const {result} = renderHook(() => useOrders(orders))
            const problems = [{}, [], null, undefined, ""]
            problems.forEach(problem => {
                act(() => result.current.updateOrder(problem, newOrder))
                expect(result.current.orders).toEqual(orders)
            })
        })
        it('при передаче {}, [] null, undefined, "", 0 в updates не меняет массив и выходит', () => {

            const {result} = renderHook(() => useOrders(orders))
            const problems = [{}, [], null, undefined, "", 1]

            problems.forEach(problem => {
                act(() => result.current.updateOrder(1, problem))
                expect(result.current.orders).toEqual(orders)
            })
        })
    })
    describe('deleteOrder удаляет заказ', () => {

        const resultSlice = [

            {
                id: 2,
                userId: 1,
                orderDate: "2024-02-12T14:15:00Z",
                status: "processing",
                totalAmount: 129990,
                deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
                items: [{productId: 3, quantity: 1, price: 129990}],
            }, {
                id: 3,
                userId: 2,
                orderDate: "2024-02-08T16:45:00Z",
                status: "shipped",
                totalAmount: 109980,
                deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
                items: [
                    {productId: 2, quantity: 1, price: 79990},
                    {productId: 7, quantity: 1, price: 29990},
                ],
            },]

        it('удаляет указанный заказ', () => {
            const {result} = renderHook(() => useOrders(ordersSlice))
            act(() => result.current.deleteOrder(1))
            expect(result.current.orders).toEqual(resultSlice)
        })
        it('при передаче несуществующего заказа ничего не удаляет', () => {
            const {result} = renderHook(() => useOrders(orders))
            act(() => result.current.deleteOrder(999))
            expect(result.current.orders).toEqual(orders)
        })
        it('при передаче {}, [] null, undefined, "",NaN в orderId  выходит', () => {
            const {result} = renderHook(() => useOrders(orders))
            const problems = [{}, [], null, undefined, "", NaN]
            problems.forEach(problem => {
                    act(() => result.current.deleteOrder(problem))
                    expect(result.current.orders).toEqual(orders)
                }
            )
        })
    })
    describe('getOrderById находит заказ по id', () => {
        const firstOrder = {
            id: 1,
            userId: 1,
            orderDate: "2024-02-10T10:30:00Z",
            status: "delivered",
            totalAmount: 114980,
            deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
            items: [
                {productId: 1, quantity: 1, price: 89990},
                {productId: 4, quantity: 1, price: 24990},
            ],
        }

        it('находит существующий заказ', () => {
            const {result} = renderHook(() => useOrders(orders))
            const existingOrder = result.current.getOrderById(1)
            expect(result.current.orders).toEqual(orders)
            expect(existingOrder).toEqual(firstOrder)
            expect(existingOrder).not.toBe(result.current.orders[0])
        })
        it('возвращает undefined для несуществующего id', () => {
            const {result} = renderHook(() => useOrders(orders))
            expect(result.current.getOrderById(999)).toBe(undefined)
        })
        it('при передаче {}, [] null, undefined, "",NaN в orderId возвращает undefined', () => {
            const {result} = renderHook(() => useOrders(orders))
            const problems = [{}, [], null, undefined, "", NaN]
            problems.forEach(problem => {
                expect(result.current.getOrderById(problem)).toBe(undefined)
            })
        })
    })
    describe('getUserOrders находит заказ пользователя', () => {

        const filteredOrders = [
            {
                id: 3,
                userId: 2,
                orderDate: "2024-02-08T16:45:00Z",
                status: "shipped",
                totalAmount: 109980,
                deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
                items: [
                    {
                        productId: 2,
                        quantity: 1,
                        price: 79990
                    },
                    {
                        productId: 7,
                        quantity: 1,
                        price: 29990
                    }
                ]
            },
            {
                id: 5,
                userId: 2,
                orderDate: "2024-02-13T11:00:00Z",
                status: "pending",
                totalAmount: 69980,
                deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
                items: [
                    {
                        productId: 9,
                        quantity: 1,
                        price: 54990
                    },
                    {
                        productId: 10,
                        quantity: 1,
                        price: 14990
                    }
                ]
            }
        ]

        it('находит существующий заказ', () => {
            const {result} = renderHook(() => useOrders(orders))
            const filterResult = result.current.getUserOrders(2)
            expect(filterResult).toEqual(filteredOrders)
            expect(filterResult[0]).not.toBe(orders[2])
        })
        it('возвращает undefined для несуществующего id', () => {
            const {result} = renderHook(() => useOrders(orders))
            expect(result.current.getUserOrders(999)).toBe(undefined)
        })
        it('при передаче {}, [] null, undefined, "",NaN в orderId возвращает undefined', () => {
            const {result} = renderHook(() => useOrders(orders))
            const problems = [{}, [], null, undefined, "", NaN]
            problems.forEach(problem => {
                expect(result.current.getUserOrders(problem)).toBe(undefined)
            })
        })
    })
    describe('ordersWithDetails содержит заказы с полной информацией', () => {

        const detailsSlice = [
            {
                id: 1,
                userId: 1,
                orderDate: "2024-02-10T10:30:00Z",
                status: "delivered",
                totalAmount: 114980,
                deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
                items: [
                    {
                        productId: 1,
                        quantity: 1,
                        price: 89990,
                        product: {
                            id: 1,
                            name: "iPhone 15 Pro",
                            price: 89990,
                            category: "Электроника",
                            description: "Смартфон Apple iPhone 15 Pro 128GB",
                            image: "https://example.com/iphone15pro.jpg",
                            inStock: true
                        }
                    },
                    {
                        productId: 4,
                        quantity: 1,
                        price: 24990,
                        product: {
                            id: 4,
                            name: "AirPods Pro 2",
                            price: 24990,
                            category: "Аудио",
                            description: "Беспроводные наушники Apple AirPods Pro 2-го поколения",
                            image: "https://example.com/airpodspro2.jpg",
                            inStock: true
                        }
                    }
                ],
                user: {
                    id: 1,
                    name: "Иван Петров",
                    email: "ivan.petrov@example.com",
                    phone: "+7 (999) 123-45-67",
                    address: "г. Москва, ул. Ленина, д. 10, кв. 15"
                }
            },
            {
                id: 2,
                userId: 1,
                orderDate: "2024-02-12T14:15:00Z",
                status: "processing",
                totalAmount: 129990,
                deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
                items: [
                    {
                        productId: 3,
                        quantity: 1,
                        price: 129990,
                        product: {
                            id: 3,
                            name: "MacBook Air M3",
                            price: 129990,
                            category: "Компьютеры",
                            description: "Ноутбук Apple MacBook Air 13 M3 256GB",
                            image: "https://example.com/macbookair.jpg",
                            inStock: true
                        }
                    }
                ],
                user: {
                    id: 1,
                    name: "Иван Петров",
                    email: "ivan.petrov@example.com",
                    phone: "+7 (999) 123-45-67",
                    address: "г. Москва, ул. Ленина, д. 10, кв. 15"
                }
            },
            {
                id: 3,
                userId: 2,
                orderDate: "2024-02-08T16:45:00Z",
                status: "shipped",
                totalAmount: 109980,
                deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
                items: [
                    {
                        productId: 2,
                        quantity: 1,
                        price: 79990,
                        product: {
                            id: 2,
                            name: "Samsung Galaxy S24",
                            price: 79990,
                            category: "Электроника",
                            description: "Смартфон Samsung Galaxy S24 256GB",
                            image: "https://example.com/galaxys24.jpg",
                            inStock: true
                        }
                    },
                    {
                        productId: 7,
                        quantity: 1,
                        price: 29990,
                        product: {
                            id: 7,
                            name: "Sony WH-1000XM5",
                            price: 29990,
                            category: "Аудио",
                            description: "Беспроводные наушники с шумоподавлением",
                            image: "https://example.com/sonywh1000xm5.jpg",
                            inStock: true
                        }
                    }
                ],
                user: {
                    id: 2,
                    name: "Мария Сидорова",
                    email: "maria.sidorova@example.com",
                    phone: "+7 (999) 234-56-78",
                    address: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8"
                }
            }
        ]
        const detailsSliceAfterDelete = [
            {
                id: 2,
                userId: 1,
                orderDate: "2024-02-12T14:15:00Z",
                status: "processing",
                totalAmount: 129990,
                deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
                items: [
                    {
                        productId: 3,
                        quantity: 1,
                        price: 129990,
                        product: {
                            id: 3,
                            name: "MacBook Air M3",
                            price: 129990,
                            category: "Компьютеры",
                            description: "Ноутбук Apple MacBook Air 13 M3 256GB",
                            image: "https://example.com/macbookair.jpg",
                            inStock: true
                        }
                    }
                ],
                user: {
                    id: 1,
                    name: "Иван Петров",
                    email: "ivan.petrov@example.com",
                    phone: "+7 (999) 123-45-67",
                    address: "г. Москва, ул. Ленина, д. 10, кв. 15"
                }
            },
            {
                id: 3,
                userId: 2,
                orderDate: "2024-02-08T16:45:00Z",
                status: "shipped",
                totalAmount: 109980,
                deliveryAddress: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8",
                items: [
                    {
                        productId: 2,
                        quantity: 1,
                        price: 79990,
                        product: {
                            id: 2,
                            name: "Samsung Galaxy S24",
                            price: 79990,
                            category: "Электроника",
                            description: "Смартфон Samsung Galaxy S24 256GB",
                            image: "https://example.com/galaxys24.jpg",
                            inStock: true
                        }
                    },
                    {
                        productId: 7,
                        quantity: 1,
                        price: 29990,
                        product: {
                            id: 7,
                            name: "Sony WH-1000XM5",
                            price: 29990,
                            category: "Аудио",
                            description: "Беспроводные наушники с шумоподавлением",
                            image: "https://example.com/sonywh1000xm5.jpg",
                            inStock: true
                        }
                    }
                ],
                user: {
                    id: 2,
                    name: "Мария Сидорова",
                    email: "maria.sidorova@example.com",
                    phone: "+7 (999) 234-56-78",
                    address: "г. Санкт-Петербург, пр. Невский, д. 25, кв. 8"
                }
            }
        ]

        it('форматирует заказы по шаблону', () => {
            const {result} = renderHook(() => useOrders(ordersSlice))
                const resultDetails = result.current.ordersWithDetails;
                expect(resultDetails).toEqual(detailsSlice)
        })
        it('изменяется при изменении orders', () => {
            const {result} = renderHook(() => useOrders(ordersSlice))
            const resultDetails = result.current.ordersWithDetails;
            act(() => {
                result.current.deleteOrder(1)
            })
            const resultDetailsNew = result.current.ordersWithDetails
            expect(resultDetails).not.toBe(resultDetailsNew)
            expect(resultDetailsNew).toEqual(detailsSliceAfterDelete)
        })
    })
})