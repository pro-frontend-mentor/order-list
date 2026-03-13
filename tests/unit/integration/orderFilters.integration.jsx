import {render, screen} from '@testing-library/react'
import {describe, it, expect, vi, beforeEach} from 'vitest'
import {MantineProvider} from "@mantine/core"
import userEvent from '@testing-library/user-event'
import OrderFilters from "../../../src/components/OrderFilters/index.jsx";
import {useState} from "react";
import {
    DEFAULT_FILTERS_STATE,
    FILTER_LABELS,
    FILTER_STATUS_OPTIONS,
    PLACEHOLDERS
} from "../../../src/constants/index.js";
import {createUserOptionsForFilters} from "../../../src/utils/components/index.js";
import {users} from "../../../src/mockData.js";

const renderWithProvider = (component) => {
    return render(<MantineProvider>
        {component}
    </MantineProvider>)
}

describe('orderFilters интеграционные тесты', () => {

    const orderFiltersConfig = {
        labels: FILTER_LABELS,
        placeholders: PLACEHOLDERS,
        statusOptions: FILTER_STATUS_OPTIONS,
        defaultState: DEFAULT_FILTERS_STATE
    }

    const userOptions = createUserOptionsForFilters(users);


    const Host = () => {
        const [filters, setFilters] = useState(() => ({
            status: "",
            userId: "",
            search: "",
        }))
        return (
            <MantineProvider>
                <OrderFilters
                    filters={filters}
                    onFiltersChange={setFilters}
                    userOptions={userOptions}
                    config={orderFiltersConfig}
                />
            </MantineProvider>
        )
    }


    const mockOnFiltersChange = vi.fn()
    beforeEach(() => {
        vi.clearAllMocks()
    })
    it('рендерит все поля фильтров', () => {
        let currentFilters = {
            status: "",
            userId: "",
            search: "",
        }

        renderWithProvider(
            <OrderFilters
                filters={currentFilters}
                onFiltersChange={mockOnFiltersChange}
                config={orderFiltersConfig}
                userOptions={userOptions}
            />
        )
        expect(screen.getByText('Фильтры')).toBeInTheDocument()
        expect(screen.getByText('Поиск')).toBeInTheDocument()
        expect(screen.getByText('Статус')).toBeInTheDocument()
        expect(screen.getByText('Клиент')).toBeInTheDocument()
        expect(screen.queryByRole('button', {name: 'Очистить'})).not.toBeInTheDocument()
    })

    it('вызывает onFiltersChange при вводе текста в поле поиска', async () => {
        const user = userEvent.setup()
        render(<Host/>)

        const input = screen.getByLabelText('Поиск')
        await user.type(input, 'тест')
        const cleanButton = screen.getByRole('button', {name: 'Очистить'})
        expect(input).toHaveValue('тест')
        expect(cleanButton).toBeInTheDocument()
    })
    it('вызывает onFiltersChange при изменении статуса', async () => {
        const user = userEvent.setup()
        render(<Host/>)
        const statusInput = screen.getByDisplayValue('Все статусы')
        await user.click(statusInput)
        await user.click(screen.getByText('Доставлен'))
        expect(statusInput).toHaveValue('Доставлен')
    })
    it('вызывает onFiltersChange при изменении Клиента', async () => {
        const user = userEvent.setup()
        render(<Host/>)
        const clientInput = screen.getByDisplayValue('Все клиенты')
        await user.click(clientInput)
        await user.click(screen.getByText('Иван Петров'))
        expect(clientInput).toHaveValue('Иван Петров')
    })
    it('очищает фильтры при клике на Очистить', async () => {
        const user = userEvent.setup()
        render(<Host/>)

        const searchInput = screen.getByLabelText('Поиск')
        await user.type(searchInput, 'тест')
        expect(searchInput).toHaveValue('тест')

        const statusInput = screen.getByDisplayValue('Все статусы')
        await user.click(statusInput)
        await user.click(screen.getByText('Доставлен'))
        expect(statusInput).toHaveValue('Доставлен')

        const clientInput = screen.getByDisplayValue('Все клиенты')
        await user.click(clientInput)
        await user.click(screen.getByText('Иван Петров'))
        expect(clientInput).toHaveValue('Иван Петров')

        const cleanButton = screen.getByRole('button', {name: 'Очистить'})
        expect(cleanButton).toBeInTheDocument()
        await user.click(cleanButton)

        expect(searchInput).toHaveValue('')
        expect(statusInput).toHaveValue('Все статусы')
        expect(clientInput).toHaveValue('Все клиенты')
        expect(screen.queryByRole('button', {name: 'Очистить'})).not.toBeInTheDocument()
    })
})