import {useState, useCallback, useMemo} from "react";
import {orders as DefaultOrders, products, users} from "../mockData.js";

const isValidId = (orderId) => {
    if (typeof orderId === "number") {
        return !Number.isNaN(orderId) &&
            Number.isFinite(orderId) &&
            orderId >= 0;
    }
    if (typeof orderId === "string") {
        return /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/.test(orderId)
    }
    return false
}

const validateOrder = (order) => {
    if (!order || typeof order !== 'object' || Array.isArray(order)) {
        return false
    }
    if (order.id == null || order.userId == null || !Array.isArray(order.items)) {
        return false
    }
    return order.items.every((item) => {
        return item && typeof item === 'object' && item.productId != null && item.price !== null
    })
}

export const useOrders = (initialOrders = DefaultOrders) => {

    const safeInitialOrder = Array.isArray(initialOrders) ?
        initialOrders.filter((order) => validateOrder(order)) :
        DefaultOrders

    const [orders, setOrders] = useState(safeInitialOrder);

    // Получение заказов с полной информацией
    const ordersWithDetails = useMemo(() => {
        return orders.map((order) => ({
            ...order,
            user: users.find((u) => u.id === order.userId),
            items: order.items.map((item) => ({
                ...item,
                product: products.find((p) => p.id === item.productId),
            })),
        }));
    }, [orders]);

    // Создание нового заказа
    const createOrder = useCallback(
        (orderData) => {
            if (!orderData || Array.isArray(orderData) || typeof orderData !== "object") {
                return
            }
            if (Object.keys(orderData).length === 0 || !Array.isArray(orderData?.items)) {
                return
            }
            const newOrder = {
                id: crypto.randomUUID().slice(0, 18),
                orderDate: new Date().toISOString(),
                status: "pending",
                totalAmount: orderData.items.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0,
                ),
                ...orderData,
            };

            setOrders((prev) => [...prev, newOrder]);
        },
        [],
    );

    // Обновление заказа
    const updateOrder = useCallback((orderId, updates) => {
        if (!isValidId(orderId)) {
            return
        }
        if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
            return
        }
        setOrders((prev) =>
            prev.map((order) => {
                if (order.id === orderId) {
                    const updatedOrder = {...order, ...updates};
                    // Пересчитываем общую сумму если изменились товары
                    if (updates.items) {
                        updatedOrder.totalAmount = updates.items.reduce(
                            (sum, item) => sum + item.price * item.quantity,
                            0,
                        );
                    }
                    return updatedOrder;
                }
                return order;
            }),
        );
    }, []);

    // Удаление заказа
    const deleteOrder = useCallback((orderId) => {
        if (!isValidId(orderId)) {
            return
        }
        setOrders((prev) => prev.filter((order) => order.id !== orderId));
    }, []);

    // Получение заказа по ID
    const getOrderById = useCallback(
        (orderId) => {
            if (!isValidId(orderId)) {
                return undefined
            }
            const order = orders.find((order) => order.id === orderId);
            return order ? {...order} : undefined
        },
        [orders],
    );
    const getDetailedOrderById = useCallback((orderId) => {
        if (!isValidId(orderId)) {
            return undefined
        }
        return ordersWithDetails.find(
            (o) => o.id === orderId,
        )
    }, [ordersWithDetails])

    // Получение заказов пользователя
    const getUserOrders = useCallback(
        (userId) => {
            if (!isValidId(userId)) {
                return undefined
            }
            const result = orders.filter((order) => order.userId === userId);
            return Array.isArray(result) && result.length > 0 ? result.map((order) => ({...order})) : undefined
        },
        [orders],
    );

    return {
        orders,
        createOrder,
        updateOrder,
        deleteOrder,
        getOrderById,
        getDetailedOrderById,
        getUserOrders,
        ordersWithDetails,
    };
};
