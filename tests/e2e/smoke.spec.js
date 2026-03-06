import { test, expect } from '@playwright/test';

test('главная загружается блоки рендерятся',async({page})=>{
    await page.goto('/')
    await expect(page).toHaveTitle('react2')
    await expect(page.getByText('Управление заказами')).toBeVisible()
    await expect(page.getByText('Список заказов (10)')).toBeVisible()
    await expect(page.getByText('Фильтры')).toBeVisible()
    await expect(page.getByText('+ Создать заказ')).toBeVisible()
})
