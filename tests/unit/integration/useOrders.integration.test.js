import {describe, it, expect} from 'vitest'
import {renderHook} from "@testing-library/react";
import {useOrders} from "../../../src/hooks/useOrders.js";
import {act} from "react";

describe('useOrders integration тесты', () => {
    const mockOrders = [
        {id: 1, userId: 1, status: 'pending', items: [], totalAmount: 1000, deliveryAddress: 'Test'},
        {id: 2, userId: 2, status: 'delivered', items: [], totalAmount: 2000, deliveryAddress: 'Test'}
    ]

    it('возвращает orders и actions', () => {
        const {result} = renderHook(() => useOrders(mockOrders))

        expect(typeof result.current.createOrder).toBe('function')
        expect(typeof result.current.updateOrder).toBe('function')
        expect(typeof result.current.deleteOrder).toBe('function')
        expect(typeof result.current.getOrderById).toBe('function')
        expect(typeof result.current.getUserOrders).toBe('function')

        expect(Array.isArray(result.current.orders)).toBe(true)
        expect(Array.isArray(result.current.ordersWithDetails)).toBe(true)
    })

    it('создает заказ', () => {
        const {result} = renderHook(() => useOrders(mockOrders))
        const initialCount = result.current.orders.length

        act(() => {
            result.current.createOrder({
                userId: 1,
                deliveryAddress: 'Test',
                items: [{productId: 1, quantity: 1, price: 999}]
            })
        })

        expect(result.current.orders.length).toBe(initialCount + 1)
        const createdOrder = result.current.orders[result.current.orders.length - 1]
        expect(createdOrder.status).toBe('pending')
        expect(createdOrder.totalAmount).toBe(999)
    })

    it('обновляет заказ', () => {
        const {result} = renderHook(() => useOrders(mockOrders))

        const orderBefore = result.current.orders.find(o => o.id === 1)
        const initialTotalAmount = orderBefore.totalAmount

        act(() => {
            result.current.updateOrder(1, {
                items: [{productId: 1, quantity: 1, price: 89990}]
            })
        })

        const updatedOrder = result.current.orders.find(o => o.id === 1)
        expect(updatedOrder.totalAmount).toBe(89990)
        expect(updatedOrder.totalAmount).not.toBe(initialTotalAmount)
    })

    it('удаляет заказ', () => {
        const {result} = renderHook(() => useOrders(mockOrders))
        const initialLength = result.current.orders.length

        act(() => {
            result.current.deleteOrder(1)
        })

        expect(result.current.orders.length).toBe(initialLength - 1)
        expect(result.current.orders.find(o => o.id === 1)).toBeUndefined()
    })

    it('показывает полную информацию заказов', () => {
        const {result} = renderHook(() => useOrders(mockOrders))

        const detailedOrders = result.current.ordersWithDetails

        expect(detailedOrders).toHaveLength(mockOrders.length)
        detailedOrders.forEach(order => {
            expect(order).toHaveProperty('user')
            expect(order.items).toBeDefined()
            order.items.forEach(item => {
                expect(item).toHaveProperty('product')
            })
        })
    })
})