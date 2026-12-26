import { expect, test } from '@playwright/test';

test.describe('Week 7 routing and data loading', () => {
  test('renders /week7, toggles demo login state, and opens /week7/account directly', async ({
    page
  }) => {
    await page.goto('/week7');

    await expect(page.getByRole('link', { name: 'หน้าทรัพยากร' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'หน้าบัญชี' })).toBeVisible();
    await expect(page.getByText('USB-C Adapter')).toBeVisible();
    await expect(page.getByText('Wireless Keyboard')).toBeVisible();
    await expect(page.getByText('สถานะ: ยังไม่ได้เข้าสู่ระบบ')).toBeVisible();

    await page.getByRole('button', { name: 'เข้าสู่ระบบตัวอย่าง' }).click();
    await expect(page.getByText('สถานะ: เข้าสู่ระบบแล้ว')).toBeVisible();

    await page.getByRole('button', { name: 'ออกจากระบบตัวอย่าง' }).click();
    await expect(page.getByText('สถานะ: ยังไม่ได้เข้าสู่ระบบ')).toBeVisible();

    await page.goto('/week7/account');
    await expect(page.getByRole('heading', { name: 'บัญชีผู้ใช้ (ตัวอย่าง)' })).toBeVisible();
  });

  test('handles empty mock list', async ({ page }) => {
    await page.goto('/week7/account');
    await page.route('**/week7/resources.json', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([])
      })
    );

    await page.getByRole('link', { name: 'หน้าทรัพยากร' }).click();
    await expect(page.getByText('ไม่พบ resources ใน mock')).toBeVisible();
  });

  test('handles HTTP error response', async ({ page }) => {
    await page.goto('/week7/account');
    await page.route('**/week7/resources.json', (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Internal Server Error' })
      })
    );

    await page.getByRole('link', { name: 'หน้าทรัพยากร' }).click();
    await expect(page.getByRole('alert')).toContainText('HTTP 500');
  });

  test('handles network error', async ({ page }) => {
    await page.goto('/week7/account');
    await page.route('**/week7/resources.json', (route) => route.abort());

    await page.getByRole('link', { name: 'หน้าทรัพยากร' }).click();
    await expect(page.getByRole('alert')).toContainText('เกิดข้อผิดพลาดระหว่างโหลดข้อมูล');
  });

  test('handles invalid JSON schema', async ({ page }) => {
    await page.goto('/week7/account');
    await page.route('**/week7/resources.json', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 123, code: null }])
      })
    );

    await page.getByRole('link', { name: 'หน้าทรัพยากร' }).click();
    await expect(page.getByRole('alert')).toContainText('รูปแบบข้อมูลไม่ถูกต้อง');
  });
});