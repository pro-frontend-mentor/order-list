import { useState, useCallback, useMemo } from "react";
import { orders as initialOrders, products, users } from "../mockData.js";
import { calculateTotalAmount } from "../utils/orderTotals.js";

const usersById = Object.fromEntries(users.map((user) => [user.id, user]));
const productsById = Object.fromEntries(
  products.map((product) => [product.id, product]),
);

export const useOrders = () => {
  const [orders, setOrders] = useState(initialOrders);

  // Создание нового заказа
  const createOrder = useCallback(
    (orderData) => {
      let createdOrder;

      setOrders((prev) => {
        const nextId =
          prev.length > 0 ? Math.max(...prev.map((o) => o.id)) + 1 : 1;

        createdOrder = {
          id: nextId,
          orderDate: new Date().toISOString(),
          status: "pending",
          totalAmount: calculateTotalAmount(orderData.items),
          ...orderData,
        };

        return [...prev, createdOrder];
      });

      return createdOrder;
    },
    [],
  );

  // Обновление заказа
  const updateOrder = useCallback((orderId, updates) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const updatedOrder = { ...order, ...updates };
          // Пересчитываем общую сумму если изменились товары
          if (updates.items) {
            updatedOrder.totalAmount = calculateTotalAmount(updates.items);
          }
          return updatedOrder;
        }
        return order;
      }),
    );
  }, []);

  // Удаление заказа
  const deleteOrder = useCallback((orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  }, []);

  // Получение заказа по ID
  const getOrderById = useCallback(
    (orderId) => {
      return orders.find((order) => order.id === orderId);
    },
    [orders],
  );

  // Получение заказов пользователя
  const getUserOrders = useCallback(
    (userId) => {
      return orders.filter((order) => order.userId === userId);
    },
    [orders],
  );

  // Получение заказов с полной информацией
  const ordersWithDetails = useMemo(() => {
    return orders.map((order) => ({
      ...order,
      user: usersById[order.userId],
      items: order.items.map((item) => ({
        ...item,
        product: productsById[item.productId],
      })),
    }));
  }, [orders]);

  return {
    orders,
    createOrder,
    updateOrder,
    deleteOrder,
    getOrderById,
    getUserOrders,
    ordersWithDetails,
  };
};
