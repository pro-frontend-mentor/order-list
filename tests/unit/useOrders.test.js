import {describe, it, expect} from 'vitest'
import {renderHook} from '@testing-library/react'
import {useOrders} from '../../src/hooks/useOrders.js'
import {act} from "react";

describe('useOrders', () => {
    it('возвращает orders и actions', () => {
        const {result} = renderHook(() => useOrders())

        expect(typeof result.current.createOrder).toBe('function')
        expect(typeof result.current.updateOrder).toBe('function')
        expect(typeof result.current.deleteOrder).toBe('function')
        expect(typeof result.current.getOrderById).toBe('function')
        expect(typeof result.current.getUserOrders).toBe('function')

        expect(Array.isArray(result.current.orders)).toBe(true)
        expect(Array.isArray(result.current.ordersWithDetails)).toBe(true)


    })
    it('создает заказ', () => {
        const {result} = renderHook(() => useOrders())
        const initialCount = result.current.orders.length

        let newOrder
        act(() =>
            newOrder = result.current.createOrder({items: [{price: 999, quantity: 999}]})
        )
        expect(newOrder).toBeDefined()
        expect(result.current.orders.length).toBe(initialCount + 1)
        expect(result.current.orders).toContainEqual(newOrder)

        expect(newOrder.status).toBe('pending')
        expect(newOrder.totalAmount).toBe(998001)
    })
    it('обновляет заказ', () => {
        const {result} = renderHook(() => useOrders())

        const orderBefore = result.current.orders.find(o => o.id === 1)
        const initialItems = orderBefore.items
        const initialTotalAmount = orderBefore.totalAmount

        const newData = {
            items: [{productId: 1, quantity: 1, price: 89990},
                {productId: 4, quantity: 99, price: 14990}]
        }

        act(() => {
            result.current.updateOrder(1, newData)
        })
        const updatedOrder = result.current.orders.find(o => o.id === 1)
        expect(updatedOrder).toBeDefined()

        expect(updatedOrder.items).toEqual(newData.items)
        expect(updatedOrder.items).not.toEqual(initialItems)

        expect(updatedOrder.totalAmount).toBe(1574000)
        expect(updatedOrder.totalAmount).not.toBe(initialTotalAmount)

        expect(updatedOrder.id).toBe(orderBefore.id)
        expect(updatedOrder.userId).toBe(orderBefore.userId)
        expect(updatedOrder.status).toBe(orderBefore.status)
        expect(updatedOrder.deliveryAddress).toBe(orderBefore.deliveryAddress)


    })
    it('удаляет заказ', () => {
        const {result} = renderHook(() => useOrders())
        const initialLength = result.current.orders.length
        const otherOrder = result.current.orders.find(o => o.id === 2)

        act(() => {
            result.current.deleteOrder(1)
        })
        const deletedOrder = result.current.orders.find(o => o.id === 1)
        const updatedOrder = result.current.orders.find(o => o.id === 2)
        const updatedLength = result.current.orders.length

        expect(deletedOrder).toBeUndefined()
        expect(updatedOrder).toEqual(otherOrder)
        expect(updatedLength).toBe(initialLength - 1)
    })
    it('показывает полную информацию заказов', () => {
        const {result} = renderHook(() => useOrders())
        const initialOrders = result.current.orders
        const initialOrder = initialOrders.find(o => o.id === 1)
        const initialOrderLength = initialOrders.length

        const detailedOrders = result.current.ordersWithDetails
        const detailedOrder = detailedOrders.find(o => o.id === 1)
        const detailedOrderLength = detailedOrders.length


        expect(detailedOrderLength).toBe(initialOrderLength)

        expect(detailedOrder.id).toBe(initialOrder.id)
        expect(detailedOrder.userId).toBe(initialOrder.userId)
        expect(detailedOrder.status).toBe(initialOrder.status)
        expect(detailedOrder.totalAmount).toBe(initialOrder.totalAmount)
        expect(detailedOrder.deliveryAddress).toBe(initialOrder.deliveryAddress)

        expect(detailedOrder.user).toBeDefined()
        expect(detailedOrder.items[0].product).toBeDefined()
    })
})