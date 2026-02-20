import { useState, useCallback } from "react";
import { MantineProvider, Container, Title, Button, Space } from "@mantine/core";
import "@mantine/core/styles.css";
import { useOrders } from "./hooks/useOrders.js";
import OrderList from "./components/OrderList";
import OrderForm from "./components/OrderForm";
import OrderDetails from "./components/OrderDetails";
import OrderFilters from "./components/OrderFilters";
import { useFilterOrders } from "./hooks/useFilterOrders.js";

function App() {
  const { saveOrder, deleteOrder, ordersWithDetails } = useOrders();

  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    userId: "",
    search: "",
  });

  // Получаем заказы с полной информацией
  const filteredOrders = useFilterOrders(ordersWithDetails, filters);

  const handleCreateOrder = useCallback(() => {
    setEditingOrder(null);
    setShowForm(true);
  }, []);

  const handleViewOrder = useCallback((order) => {
    setViewingOrder(order);
  }, []);

  const handleFormSubmit = useCallback(
    (formData) => {
      saveOrder(editingOrder, formData);
      setShowForm(false);
      setEditingOrder(null);
    },
    [editingOrder, saveOrder],
  );

  const handleFormCancel = useCallback(() => {
    setShowForm(false);
    setEditingOrder(null);
  }, []);

  const handleDeleteOrder = useCallback((orderId) => {
    if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
      deleteOrder(orderId);
    }
  }, [deleteOrder]);

  const handleCloseDetails = useCallback(() => {
    setViewingOrder(null);
  }, []);

  const handleEditOrder = useCallback((order) => {
    setEditingOrder(order);
    setShowForm(true);
    setViewingOrder(null);
  }, []);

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

        <OrderList orders={filteredOrders} onEditOrder={handleEditOrder} onDeleteOrder={handleDeleteOrder} onViewOrder={handleViewOrder} />
        {showForm && <OrderForm order={editingOrder} onSubmit={handleFormSubmit} onCancel={handleFormCancel} />}
        {viewingOrder && <OrderDetails order={viewingOrder} onClose={handleCloseDetails} onEdit={handleEditOrder} />}
      </Container>
    </MantineProvider>
  );
}

export default App;
