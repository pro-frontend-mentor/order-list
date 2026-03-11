import {render, screen} from '@testing-library/react'
import {describe, it, expect, vi, beforeEach} from 'vitest'
import {MantineProvider} from "@mantine/core"
import userEvent from '@testing-library/user-event'
import OrderList from "../../../src/components/OrderList/index.jsx"

// Обёртка для рендеринга с MantineProvider
// Mantine компоненты требуют провайдера для корректной работы
const renderWithProvider = (component) => {
    return render(<MantineProvider>
        {component}
    </MantineProvider>)
}

describe('OrderList интеграционные тесты', () => {
    const mockOnEditOrder = vi.fn()
    const mockOnDeleteOrder = vi.fn()
    const mockOnViewOrder = vi.fn()

    const mockOrders = [{
        id: 10,
        userId: 5,
        user: {
            id: 5, name: 'Дмитрий Морозов', email: 'dmitry.morozov@example.com'
        },
        orderDate: "2024-02-06T12:00:00Z",
        status: "delivered",
        totalAmount: 44980,
        deliveryAddress: "г. Казань, ул. Баумана, д. 18, кв. 12",
        items: [{productId: 7, quantity: 1, price: 29990}, {productId: 10, quantity: 1, price: 14990},],
    }]

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('отображает список заказов', () => {
        renderWithProvider(<OrderList
            orders={mockOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)

        expect(screen.getByText('Клиент')).toBeInTheDocument()
        expect(screen.getByText('Дата')).toBeInTheDocument()
        expect(screen.getByText('Статус')).toBeInTheDocument()
        expect(screen.getByText('Сумма')).toBeInTheDocument()
        expect(screen.getByText('Товаров')).toBeInTheDocument()
        expect(screen.getByText('Действия')).toBeInTheDocument()

        expect(screen.getByText('#10')).toBeInTheDocument()
        expect(screen.getByText('Дмитрий Морозов')).toBeInTheDocument()
        expect(screen.getByText('Доставлен')).toBeInTheDocument()
        expect(screen.getByText('Просмотр')).toBeInTheDocument()
        expect(screen.getByText('Изменить')).toBeInTheDocument()
        expect(screen.getByText('Удалить')).toBeInTheDocument()
    })

    it('отображает пустое состояние когда заказов нет', () => {
        renderWithProvider(<OrderList
            orders={[]}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)

        expect(screen.getByText('Заказов пока нет')).toBeInTheDocument()
    })

    it('отображает несколько заказов корректно', () => {
        const multipleOrders = [mockOrders[0], {
            id: 2,
            userId: 1,
            user: {
                id: 1, name: "Иван Петров", email: "ivan.petrov@example.com",
            },
            orderDate: "2024-02-12T14:15:00Z",
            status: "processing",
            totalAmount: 129990,
            deliveryAddress: "г. Москва, ул. Ленина, д. 10, кв. 15",
            items: [{productId: 3, quantity: 1, price: 129990}],
        }]

        renderWithProvider(<OrderList
            orders={multipleOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)

        expect(screen.getByText('#2')).toBeInTheDocument()
        expect(screen.getByText('#10')).toBeInTheDocument()
        expect(screen.getByText('Иван Петров')).toBeInTheDocument()
        expect(screen.getByText('Дмитрий Морозов')).toBeInTheDocument()
    })

    it('вызывает onEditOrder при клике на "Изменить"', async () => {
        const user = userEvent.setup()

        renderWithProvider(<OrderList
            orders={mockOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)
        const editButton = screen.getByRole('button', {name: 'Изменить'})
        await user.click(editButton)
        expect(mockOnEditOrder).toHaveBeenCalledTimes(1)
        expect(mockOnEditOrder).toHaveBeenCalledWith(mockOrders[0])
    })

    it('вызывает onDeleteOrder при клике на "Удалить"', async () => {
        const user = userEvent.setup()

        renderWithProvider(<OrderList
            orders={mockOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)
        const deleteButton = screen.getByRole('button', {name: 'Удалить'})
        await user.click(deleteButton)
        expect(mockOnDeleteOrder).toHaveBeenCalledTimes(1)
        expect(mockOnDeleteOrder).toHaveBeenCalledWith(10)
    })

    it('вызывает onViewOrder при клике на "Просмотр"', async () => {
        const user = userEvent.setup()

        renderWithProvider(<OrderList
            orders={mockOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)
        const viewButton = screen.getByRole('button', {name: 'Просмотр'})
        await user.click(viewButton)
        expect(mockOnViewOrder).toHaveBeenCalledTimes(1)
        expect(mockOnViewOrder).toHaveBeenCalledWith(mockOrders[0])
    })

    it('отображает количество заказов в заголовке', () => {
        renderWithProvider(<OrderList
            orders={mockOrders}
            onEditOrder={mockOnEditOrder}
            onDeleteOrder={mockOnDeleteOrder}
            onViewOrder={mockOnViewOrder}
        />)
        const title = screen.getByRole('heading', {name: /Список заказов/})
        expect(title).toHaveTextContent('Список заказов (1)')
    })
})