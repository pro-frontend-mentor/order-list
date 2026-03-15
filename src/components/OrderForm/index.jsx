import {useCallback, useMemo} from "react";
import {formatPrice} from "../../utils/formatters.js";
import {
    Modal,
    TextInput,
    Select,
    Button,
    Group,
    Stack,
    Paper,
    Text,
    NumberInput,
    Divider,
} from "@mantine/core";

import {
    calculateTotalAmount,
    validateForm,
} from "../../utils/components/index.js";
import {useForm} from "../../hooks/useForm.js";

const OrderForm = ({orderId, products, users, order, onSubmit, onCancel, config, modalSize}) => {

    const {
        formData,
        selectedProduct,
        setSelectedProduct,
        quantity,
        setQuantity,
        addItem,
        removeItem,
        handleUpdateItemQuantity,
        handleFormFieldChange,
        userOptions,
        productOptions
    } = useForm({products, users, order, defaultState: config.defaultState, defaultQuantity: config.defaultQuantity})

    const handleSubmit = useCallback((e) => {
        e.preventDefault();
        if (!validateForm(formData)) {
            alert("Заполните все обязательные поля и добавьте хотя бы один товар");
            return;
        }
        onSubmit(formData);
    }, [formData, onSubmit]);

    const currentPrice = useMemo(() =>
            formatPrice(calculateTotalAmount(formData.items))
        , [formData.items])

    if (orderId && !order) return <Modal
        opened={true}
        onClose={onCancel}
        title={'Ошибка изменения заказа'}
        size={modalSize}
    >
        <p>Заказ не найден/удален</p>
    </Modal>


    return (
        <Modal
            opened={true}
            onClose={onCancel}
            title={order ? "Редактировать заказ" : "Создать заказ"}
            size={modalSize}
        >
            <form onSubmit={handleSubmit}>
                <Stack gap="md">
                    <Select
                        label="Клиент"
                        placeholder="Выберите клиента"
                        data={userOptions}
                        value={formData.userId?.toString() || ''}
                        onChange={(value) => handleFormFieldChange('userId', parseInt(value) || "")}
                        required
                        withAsterisk
                    />

                    <TextInput
                        label="Адрес доставки"
                        placeholder="Введите адрес доставки"
                        value={formData.deliveryAddress}
                        onChange={(e) =>
                            handleFormFieldChange('deliveryAddress', e.target.value)
                        }
                        required
                        withAsterisk
                    />

                    <Select
                        label="Статус"
                        data={config.statusOptions}
                        value={formData.status}
                        onChange={(value) =>
                            handleFormFieldChange('status', value)
                        }
                    />

                    <div>
                        <Text fw={500} size="sm" mb="xs">
                            Товары *
                        </Text>

                        <Group mb="md">
                            <Select
                                placeholder="Выберите товар"
                                data={productOptions}
                                value={selectedProduct}
                                onChange={setSelectedProduct}
                                style={{flex: 1, minWidth: 200}}
                            />
                            <NumberInput
                                placeholder="Кол-во"
                                value={quantity}
                                onChange={(value) => setQuantity(value || 1)}
                                min={1}
                                w={80}
                                disabled={!selectedProduct}
                            />
                            <Button onClick={addItem} disabled={!selectedProduct}>
                                Добавить
                            </Button>
                        </Group>

                        {formData.items.length === 0 ? (
                            <Paper p="md" withBorder>
                                <Text ta="center" c="dimmed">
                                    Товары не добавлены
                                </Text>
                            </Paper>
                        ) : (
                            <>
                                <Stack gap="xs">
                                    {formData.items.map((item) => {
                                        const product = products.find((p) => p.id === item.productId);
                                        return (
                                            <Paper key={item.productId} p="md" withBorder>
                                                <Group justify="space-between">
                                                    <div style={{flex: 1}}>
                                                        <Text fw={500}>{product?.name}</Text>
                                                        <Group gap="xs" align="center">
                                                            <Text size="sm" c="dimmed">
                                                                {formatPrice(item.price)} ×
                                                            </Text>
                                                            <NumberInput
                                                                value={item.quantity}
                                                                onChange={(value) =>
                                                                    handleUpdateItemQuantity(
                                                                        item.productId,
                                                                        value || 0,
                                                                    )
                                                                }
                                                                min={1}
                                                                w={80}
                                                                size="xs"
                                                            />
                                                            <Text size="sm" c="dimmed">
                                                                шт.
                                                            </Text>
                                                        </Group>
                                                    </div>
                                                    <Group gap="md" align="center">
                                                        <Text fw={600} size="lg">
                                                            {formatPrice(item.price * item.quantity)}
                                                        </Text>
                                                        <Button
                                                            color="red"
                                                            variant="light"
                                                            size="xs"
                                                            onClick={() => removeItem(item.productId)}
                                                        >
                                                            Удалить
                                                        </Button>
                                                    </Group>
                                                </Group>
                                            </Paper>
                                        );
                                    })}
                                </Stack>
                                <Divider my="md"/>
                                <Paper p="md" bg="gray.0">
                                    <Group justify="space-between">
                                        <Text fw={600} size="lg">
                                            Общая сумма:
                                        </Text>
                                        <Text fw={700} size="xl" c="green">
                                            {currentPrice || 0}
                                        </Text>
                                    </Group>
                                </Paper>
                            </>
                        )}
                    </div>

                    <Group justify="flex-end" mt="xl">
                        <Button variant="light" onClick={onCancel}>
                            Отмена
                        </Button>
                        <Button type="submit" color="green">
                            {order ? "Сохранить" : "Создать заказ"}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Modal>
    );
};

export default OrderForm;
