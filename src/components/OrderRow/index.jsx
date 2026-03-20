import {
  formatPrice,
  formatDate,
  formatOrderStatus,
  getStatusColor,
} from "../../utils/formatters.js";
import { Table, Badge, Button, Group, Stack, Text } from "@mantine/core";
import { memo } from "react";

const OrderRow = ({ order, onEditOrder, onDeleteOrder, onViewOrder, buttonVariants, buttonColors, buttonSize }) => {
  return (
    <Table.Tr>
      <Table.Td>#{order.id}</Table.Td>
      <Table.Td>
        <Stack gap={4}>
          <Text fw={500}>{order.user?.name}</Text>
          <Text size="sm" c="dimmed">
            {order.user?.email}
          </Text>
        </Stack>
      </Table.Td>
      <Table.Td>{formatDate(order.orderDate)}</Table.Td>
      <Table.Td>
        <Badge color={getStatusColor(order.status)} variant="filled">
          {formatOrderStatus(order.status)}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text fw={600}>{formatPrice(order.totalAmount)}</Text>
      </Table.Td>
      <Table.Td>{order.items.length}</Table.Td>
      <Table.Td>
        <Group gap="xs">
          <Button
            variant={buttonVariants.VIEW}
            size={buttonSize}
            onClick={() => onViewOrder(order.id)}
          >
            Просмотр
          </Button>
          <Button
            variant={buttonVariants.EDIT}
            size={buttonSize}
            onClick={() => onEditOrder(order.id)}
          >
            Изменить
          </Button>
          <Button
            variant={buttonVariants.DELETE}
            color={buttonColors.DELETE}
            size={buttonSize}
            onClick={() => onDeleteOrder(order.id)}
          >
            Удалить
          </Button>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
};

export default memo(OrderRow);
