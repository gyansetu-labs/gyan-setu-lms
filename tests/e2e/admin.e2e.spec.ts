import { test, expect, Page } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/shared/payload/payload.config.js'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser, baseURL }) => {
    await seedTestUser()

    const context = await browser.newContext({ baseURL })
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('/admin')
    await expect(page).toHaveURL('/admin')
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto('/admin/collections/users')
    await expect(page).toHaveURL('/admin/collections/users')
    const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto('/admin/collections/pages/create')
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="title"]')
    await expect(editViewArtifact).toBeVisible()

    // Opening the create view saves an empty draft, so remove it again.
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/\d+$/)
    const payload = await getPayload({ config })
    await payload.delete({
      collection: 'pages',
      id: page.url().split('/').pop()!,
      context: { disableRevalidate: true },
    })
  })

  test('inquiries open on New and only the status can be changed', async () => {
    const payload = await getPayload({ config })
    const data = {
      name: 'Inquiry test',
      contact: 'inquiry-test@example.com',
      role: 'student' as const,
      message: 'Where can I find the practice questions?',
    }
    const { id, createdAt } = await payload.create({ collection: 'inquiries', data })
    const list = '/admin/collections/inquiries'
    const api = `/api/inquiries/${id}`

    try {
      await page.goto(list)
      const inquiry = page.locator(`a[href="${list}/${id}"]`).first()
      const showAll = page.getByRole('link', { name: 'Show all', exact: true })
      const description = page.getByText(/Visitors send inquiries/)
      await expect(description).toBeVisible()
      await expect(showAll).toHaveCSS('text-decoration-line', 'underline')
      await inquiry.click()
      await expect(page.locator('#field-name')).not.toBeEditable()
      await expect(description).toHaveCount(0)
      await expect(page.getByRole('link', { name: 'Show new only' })).toHaveCount(0)
      await expect(page.locator('#field-contact')).not.toBeEditable()
      await expect(page.locator('#field-role [role="combobox"]')).toBeDisabled()
      await expect(page.locator('#field-message')).not.toBeEditable()

      const textColor = await page.locator('body').evaluate((body) => getComputedStyle(body).color)
      for (const selector of [
        '#field-name',
        '#field-contact',
        '#field-role .rs__single-value',
        '#field-message',
      ]) {
        await expect(page.locator(selector)).toHaveCSS('color', textColor)
      }

      const save = page.getByRole('button', { name: 'Save', exact: true })
      await expect(save).toBeDisabled()
      await page.locator('#field-status [role="combobox"]').click()
      await page.getByRole('option', { name: 'Replied' }).click()
      await expect(save).toBeEnabled()
      const beforeSave = await page.request.get(api)
      expect((await beforeSave.json()).status).toBe('new')
      const saved = page.waitForResponse(
        (res) => res.request().method() === 'PATCH' && new URL(res.url()).pathname === api,
      )
      await save.click()
      expect((await saved).ok()).toBe(true)
      await page.reload()
      await expect(page.locator('#field-status')).toContainText('Replied')

      const response = await page.request.patch(api, {
        data: {
          name: 'Edited',
          contact: 'other@example.com',
          role: 'parent',
          message: 'Edited',
          createdAt: '2001-01-01T00:00:00.000Z',
          status: 'closed',
        },
      })
      expect(response.ok()).toBe(true)
      expect((await response.json()).doc).toMatchObject({ ...data, createdAt, status: 'closed' })

      await page.goto(list)
      await expect(showAll).toBeVisible()
      await expect(inquiry).toHaveCount(0)
      await showAll.click()
      await expect(inquiry).toBeVisible()
      await page.getByRole('link', { name: 'Show new only' }).click()
      await expect(showAll).toBeVisible()
      await expect(inquiry).toHaveCount(0)
    } finally {
      await payload.delete({ collection: 'inquiries', id })
    }
  })
})
