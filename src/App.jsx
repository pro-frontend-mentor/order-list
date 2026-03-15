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
    BUTTON_COLORS, BUTTON_SIZE,
    BUTTON_VARIANTS,
    DEFAULT_FILTERS_STATE,
    DEFAULT_FORM_QUANTITY,
    DEFAULT_FORM_STATE, EMPTY_STATE_MESSAGE,
    FILTER_LABELS,
    FILTER_STATUS_OPTIONS,
    FORM_STATUS_OPTIONS, MODAL_SIZE,
    PLACEHOLDERS, TABLE_MIN_WIDTH, TABLE_TITLE,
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
    const {createOrder, updateOrder, deleteOrder, ordersWithDetails, getDetailedOrderById} = useOrders();
    const [overlay, setOverlay] = useState({kind: 'none', orderId: null})
    const [filters, setFilters] = useState(() => DEFAULT_FILTERS_STATE);

    const filteredOrders = useMemo(() => filterOrders(ordersWithDetails, filters), [ordersWithDetails, filters])

    const handleFormSubmit = useCallback((formData) => {
        if (overlay.orderId) {
            updateOrder(overlay.orderId, formData);
        } else {
            createOrder(formData);
        }
        setOverlay({kind: 'none', orderId: null})
    }, [createOrder, overlay.orderId, updateOrder]);

    const handleDeleteOrder = useCallback((orderId) => {
        if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
            deleteOrder(orderId);
        }
    }, [deleteOrder]);

    const handleFormCancel = useCallback(() => {
        setOverlay({kind: 'none', orderId: null})
    }, []);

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

    let order = null
    if (overlay.kind !== 'none') {
        order = getDetailedOrderById(overlay.orderId)
    }

    const isShowForm = overlay.kind === 'form'
    const isShowDetails = overlay.orderId && overlay.kind === 'details'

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
                    emptyStateMessage={EMPTY_STATE_MESSAGE}
                    minWidth={TABLE_MIN_WIDTH}
                    title={TABLE_TITLE}
                    buttonVariants={BUTTON_VARIANTS}
                    buttonColors={BUTTON_COLORS}
                    buttonSize={BUTTON_SIZE}
                />

                {isShowForm && (
                    <OrderForm
                        orderId={overlay.orderId}
                        products={products}
                        users={users}
                        order={order}
                        onSubmit={handleFormSubmit}
                        onCancel={handleFormCancel}
                        config={ORDER_FORM_CONFIG}
                        modalSize={MODAL_SIZE}
                    />
                )}

                {isShowDetails && (
                    <OrderDetails
                        products={products}
                        order={order}
                        onClose={handleCloseDetails}
                        onEdit={handleEditOrder}
                        size={MODAL_SIZE}
                    />
                )}
            </Container>
        </div>
    );
}

export default App;
