import {useCallback, useMemo, useState} from "react";
import {Container,} from "@mantine/core";
import "@mantine/core/styles.css";
import {useOrders} from "./hooks/useOrders.js";
import OrderList from "./components/OrderList";
import OrderForm from "./components/OrderForm";
import OrderDetails from "./components/OrderDetails";
import OrderFilters from "./components/OrderFilters";
import {filterOrders} from "./utils/filterOrders.js";
import {
    DEFAULT_FILTERS_STATE,
    DEFAULT_FORM_QUANTITY,
    DEFAULT_FORM_STATE,
    FILTER_LABELS,
    FILTER_STATUS_OPTIONS,
    FORM_STATUS_OPTIONS,
    PLACEHOLDERS,
} from "./constants/index.js";
import {products, users} from "./mockData.js";
import {createUserOptionsForFilters} from "./utils/components/index.js";
import HeaderBlock from "./components/HeaderBlock/index.jsx";
import ControllerBlock from "./components/ControllerBlock/index.jsx";

const ORDER_FILTERS_CONFIG = {
    labels: FILTER_LABELS,
    placeholders: PLACEHOLDERS,
    statusOptions: FILTER_STATUS_OPTIONS,
    defaultState: DEFAULT_FILTERS_STATE
};
const ORDER_FORM_CONFIG = {
    statusOptions: FORM_STATUS_OPTIONS,
    defaultState: DEFAULT_FORM_STATE,
    defaultQuantity: DEFAULT_FORM_QUANTITY
}

function App() {
    const {createOrder, updateOrder, deleteOrder, ordersWithDetails} = useOrders();
    const [overlay, setOverlay] = useState({kind: 'none', orderId: null})
    const [filters, setFilters] = useState(() => DEFAULT_FILTERS_STATE);

    const filteredOrders = useMemo(() => filterOrders(ordersWithDetails, filters), [ordersWithDetails, filters])

    const getDetailedOrder = useCallback(
        (id) => {
            // return ordersWithDetails.find(
            //     (o) => o.id === id,
            // )
            return null
        },
        [ordersWithDetails],
    );

    const handleFormSubmit = useCallback((formData) => {
        if (
            overlay.orderId
        ) {
            updateOrder(overlay.orderId, formData);
        } else {
            createOrder(formData);
        }
        setOverlay({kind: 'none', orderId: null})
    }, [createOrder, overlay.orderId, updateOrder]);

    const handleFormCancel = useCallback(() => {
        setOverlay({kind: 'none', orderId: null})
    }, []);

    const handleDeleteOrder = useCallback((orderId) => {
        if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
            deleteOrder(orderId);
        }
    }, [deleteOrder]);

    const handleCloseDetails = useCallback(() => {
        setOverlay({kind: 'none', orderId: null})
    }, []);

    const handleCreateOrder = useCallback(() => {
        setOverlay({kind: 'form', orderId: null})
    }, [])

    const handleViewOrder = useCallback((id) => {
        setOverlay({kind: 'details', orderId: id})
    }, []);

    const handleEditOrder = useCallback((id) => {
        setOverlay({kind: 'form', orderId: id})
    }, [])

    const order = getDetailedOrder(overlay.orderId)


    const isShowForm = overlay.kind === 'form'
    const isShowDetails =  overlay.kind === 'details'

    const userOptions = useMemo(() => createUserOptionsForFilters(users), [users]);

    return (
        <div>
            <Container size="xl" py="xl">
                <HeaderBlock/>

                <OrderFilters filters={filters} onFiltersChange={setFilters} userOptions={userOptions}
                              config={ORDER_FILTERS_CONFIG}/>


                <ControllerBlock onClick={handleCreateOrder}/>

                <OrderList
                    orders={filteredOrders}
                    onEditOrder={handleEditOrder}
                    onDeleteOrder={handleDeleteOrder}
                    onViewOrder={handleViewOrder}
                />

                {isShowForm  && (
                    <OrderForm
                        orderId={overlay.orderId}
                        products={products}
                        users={users}
                        order={order}
                        onSubmit={handleFormSubmit}
                        onCancel={handleFormCancel}
                        config={ORDER_FORM_CONFIG}
                    />
                )}

                {isShowDetails && (
                    <OrderDetails
                        products={products}
                        order={order}
                        onClose={handleCloseDetails}
                        onEdit={handleEditOrder}
                    />
                )}
            </Container>
        </div>
    );
}

export default App;
