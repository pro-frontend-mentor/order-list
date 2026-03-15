import {Paper, Title, Text, Table} from "@mantine/core";
import OrderRow from "../OrderRow";
import {memo} from "react";

const OrderList = ({
                       orders = [],
                       onEditOrder,
                       onDeleteOrder,
                       onViewOrder,
                       emptyStateMessage,
                       minWidth,
                       title,
                       buttonVariants,
                       buttonColors,
                       buttonSize
                   }) => {
    if (orders.length === 0) {
        return (
            <Paper p="xl" withBorder>
                <Text ta="center" c="dimmed" size="lg">
                    {emptyStateMessage}
                </Text>
            </Paper>
        );
    }

    return (
        <Paper p="md" withBorder>
            <Title order={3} mb="md">
                {title} ({orders.length})
            </Title>
            <Table.ScrollContainer minWidth={minWidth}>
                <Table striped highlightOnHover>
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>№ заказа</Table.Th>
                            <Table.Th>Клиент</Table.Th>
                            <Table.Th>Дата</Table.Th>
                            <Table.Th>Статус</Table.Th>
                            <Table.Th>Сумма</Table.Th>
                            <Table.Th>Товаров</Table.Th>
                            <Table.Th>Действия</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {orders.map((row) => (
                            <OrderRow
                                key={row.id}
                                order={row}
                                onEditOrder={onEditOrder}
                                onDeleteOrder={onDeleteOrder}
                                onViewOrder={onViewOrder}
                                buttonVariants={buttonVariants}
                                buttonColors={buttonColors}
                                buttonSize={buttonSize}
                            />
                        ))}
                    </Table.Tbody>
                </Table>
            </Table.ScrollContainer>
        </Paper>
    );
};

export default memo(OrderList);
