import { useState, useCallback, useMemo } from "react";
import {
  MantineProvider,
  Container,
  Title,
  Button,
  Space,
} from "@mantine/core";
import "@mantine/core/styles.css";
import { useOrders } from "./hooks/useOrders.js";
import OrderList from "./components/OrderList";
import OrderForm from "./components/OrderForm";
import OrderDetails from "./components/OrderDetails";
import OrderFilters from "./components/OrderFilters";
import { DEFAULT_FILTERS } from "./constants/common.js";

function App() {
  const { createOrder, updateOrder, deleteOrder, ordersWithDetails } =
    useOrders();

  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Получаем заказы с полной информацией
  const filteredOrders = useMemo(() => {
    return ordersWithDetails.filter((order) => {
      // Фильтр по статусу
      if (filters.status && order.status !== filters.status) {
        return false;
      }

      if (filters.userId && order.userId !== parseInt(filters.userId)) {
        return false;
      }

      // Поиск
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesOrderId = order.id.toString().includes(searchLower);
        const matchesUserName = order.user?.name
          .toLowerCase()
          .includes(searchLower);
        const matchesUserEmail = order.user?.email
          .toLowerCase()
          .includes(searchLower);

        if (!matchesOrderId && !matchesUserName && !matchesUserEmail) {
          return false;
        }
      }

      return true;
    });
  }, [ordersWithDetails, filters]);

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setShowForm(true);
  };

  const handleEditOrder = useCallback((order) => {
    setViewingOrder(null);
    setEditingOrder(order);
    setShowForm(true);
  }, []);

  const handleViewOrder = useCallback(
    (order) => {
      setViewingOrder(order);
    },
    [],
  );

  const handleFormSubmit = (formData) => {
    if (editingOrder) {
      updateOrder(editingOrder.id, formData);
    } else {
      createOrder(formData);
    }
    setShowForm(false);
    setEditingOrder(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingOrder(null);
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
      deleteOrder(orderId);
    }
  };

  const handleCloseDetails = () => {
    setViewingOrder(null);
  };

  return (
    <MantineProvider>
      <Container size="xl" py="xl">
        <Title order={1} mb="xl">
          Управление заказами
        </Title>

        <OrderFilters filters={filters} onFiltersChange={setFilters} />

        <Space h="xl" />

        <Button color="green" size="md" onClick={handleCreateOrder} mb="xl">
          + Создать заказ
        </Button>

        <OrderList
          orders={filteredOrders}
          onEditOrder={handleEditOrder}
          onDeleteOrder={handleDeleteOrder}
          onViewOrder={handleViewOrder}
        />

        {showForm && (
          <OrderForm
            order={editingOrder}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        {viewingOrder && (
          <OrderDetails
            order={viewingOrder}
            onClose={handleCloseDetails}
            onEdit={handleEditOrder}
          />
        )}
      </Container>
    </MantineProvider>
  );
}

export default App;
