import {useState, useMemo, useCallback} from "react";
import {
  MantineProvider,
  Container,
  Title,
  Button,
  Space,
} from "@mantine/core";
import "@mantine/core/styles.css";
import {useOrders} from "./hooks/useOrders.js";
import OrderList from "./components/OrderList";
import OrderForm from "./components/OrderForm";
import OrderDetails from "./components/OrderDetails";
import OrderFilters from "./components/OrderFilters";
import {filterOrders} from "./utils/filterOrders.js";

function App() {
  const {createOrder, updateOrder, deleteOrder, ordersWithDetails} =
      useOrders();

  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    userId: "",
    search: "",
  });

  const filteredOrders = useMemo(() => filterOrders(ordersWithDetails, filters), [ordersWithDetails, filters])

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setShowForm(true);
  };

  const handleViewOrder = useCallback(
      (order) => {
        const orderWithDetailsNew = ordersWithDetails.find(
            (o) => o.id === order.id,
        );
        setViewingOrder(orderWithDetailsNew);
        setShowDetails(true)
      },
      [setViewingOrder, ordersWithDetails],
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

          <OrderFilters filters={filters} onFiltersChange={setFilters}/>

          <Space h="xl"/>

          <Button color="green" size="md" onClick={handleCreateOrder} mb="xl">
            + Создать заказ
          </Button>

          <OrderList
              orders={filteredOrders}
              onEditOrder={(order) => {
                setEditingOrder(order);
                setShowForm(true);
                setViewingOrder(null);
              }}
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

          {showDetails && (
              <OrderDetails
                  order={viewingOrder}
                  onClose={handleCloseDetails}
                  onEdit={(order) => {
                    setEditingOrder(order);
                    setShowForm(true);
                    setViewingOrder(null);
                  }}
              />
          )}
        </Container>
      </MantineProvider>
  );
}

export default App;
