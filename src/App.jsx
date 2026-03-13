import {useState, useMemo, useCallback} from "react";
import {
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
import {
    FILTER_LABELS, PLACEHOLDERS,
    FILTER_STATUS_OPTIONS,
    FORM_STATUS_OPTIONS,
    DEFAULT_FORM_STATE,
    DEFAULT_FILTERS_STATE,
    DEFAULT_FORM_QUANTITY,
} from "./constants/index.js";
import {products, users} from "./mockData.js";
import {createUserOptionsForFilters} from "./utils/components/index.js";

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
    const {createOrder, updateOrder, deleteOrder, ordersWithDetails} =
        useOrders();

    //типов нету, jsdoc не буду писать на всю страницу, поэтому пишу тут
    // type Kind = 'none'|'form'|'details'

    // interface Payload {
    //         id: number|string - обратная совместимость с uuid укороченым
    //         userId: number
    //         orderDate: string
    //         status: string
    //         totalAmount: number
    //         deliveryAddress: string
    //         items: Item[]
    //         user: User
    //     }
    //
    // interface Item {
    //         productId: number
    //         quantity: number
    //         price: number
    //         product: Product
    //     }
    //
    // interface Product {
    //         id: number
    //         name: string
    //         price: number
    //         category: string
    //         description: string
    //         image: string
    //         inStock: boolean
    //     }
    //
    // interface User {
    //         id: number
    //         name: string
    //         email: string
    //         phone: string
    //         address: string
    //     }

    const [overlay, setOverlay] = useState({kind: 'none', payload: null})

    const isShowForm = overlay.kind === 'form'
    const isShowDetails = overlay.kind === 'details'

    const [filters, setFilters] = useState(() => DEFAULT_FILTERS_STATE);

    const filteredOrders = useMemo(() => filterOrders(ordersWithDetails, filters), [ordersWithDetails, filters])

    const handleCreateOrder = useCallback(() => {

        setOverlay({kind: 'form', payload: null})
    }, []);

    const handleViewOrder = useCallback(
        (order) => {
            const orderWithDetailsNew = ordersWithDetails.find(
                (o) => o.id === order.id,
            );
            setOverlay({kind: 'details', payload: orderWithDetailsNew})
        },
        [ordersWithDetails],
    );

    const handleFormSubmit = useCallback((formData) => {
        if (
            overlay.payload && isShowForm
        ) {
            updateOrder(overlay.payload, formData);
        } else {
            createOrder(formData);
        }
        setOverlay({kind: 'none', payload: null})
    }, [createOrder, isShowForm, overlay.payload, updateOrder]);

    const handleFormCancel = useCallback(() => {
        setOverlay({kind: 'none', payload: null})
    }, []);

    const handleDeleteOrder = useCallback((orderId) => {
        if (window.confirm("Вы уверены, что хотите удалить этот заказ?")) {
            deleteOrder(orderId);
        }
    }, [deleteOrder]);

    const handleCloseDetails = useCallback(() => {
        setOverlay({kind: 'none', payload: null})
    }, []);

    const handleEditOrder = useCallback((order) => {
        setOverlay({kind: 'form', payload: order})
    }, [])


    const userOptions = useMemo(() => createUserOptionsForFilters(users), [users]);

    return (
        <div>
            <Container size="xl" py="xl">
                <Title order={1} mb="xl">
                    Управление заказами
                </Title>

                <OrderFilters filters={filters} onFiltersChange={setFilters} userOptions={userOptions}
                              config={ORDER_FILTERS_CONFIG}/>

                <Space h="xl"/>

                <Button color="green" size="md" onClick={handleCreateOrder} mb="xl">
                    + Создать заказ
                </Button>

                <OrderList
                    orders={filteredOrders}
                    onEditOrder={handleEditOrder}
                    onDeleteOrder={handleDeleteOrder}
                    onViewOrder={handleViewOrder}
                />

                {isShowForm && (
                    <OrderForm
                        products={products}
                        users={users}
                        order={overlay.payload}
                        onSubmit={handleFormSubmit}
                        onCancel={handleFormCancel}
                        config={ORDER_FORM_CONFIG}
                    />
                )}

                {isShowDetails && (
                    <OrderDetails
                        order={overlay.payload}
                        onClose={handleCloseDetails}
                        onEdit={handleEditOrder}
                    />
                )}
            </Container>
        </div>
    );
}

export default App;
