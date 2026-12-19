import { expect, test } from '@playwright/test';

test.describe('Week 6 Resource List (/week6)', () => {
	test('1. success: โหลดสำเร็จและแสดงรายการสินค้า', async ({ page }) => {
		await page.route('**/week6/resources.json', async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify([
					{ id: 'r-001', code: 'E-USB-C', name: 'USB-C Adapter', isActive: true },
					{ id: 'r-002', code: 'E-HDMI', name: 'HDMI Cable', isActive: true },
					{ id: 'r-003', code: 'E-OLD', name: 'Legacy Charger', isActive: false }
				])
			});
		});

		await page.goto('/week6');
		await page.getByRole('button', { name: /โหลดรายการ/ }).click();

		await expect(page.getByText('USB-C Adapter')).toBeVisible();
		await expect(page.getByText('HDMI Cable')).toBeVisible();
		await expect(page.getByText('Legacy Charger')).toBeVisible();
	});

	test('2. empty: โหลดสำเร็จแต่ได้รายการว่างและแสดงข้อความไม่พบรายการ', async ({ page }) => {
		await page.route('**/week6/resources.json', async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify([])
			});
		});

		await page.goto('/week6');
		await page.getByRole('button', { name: /โหลดรายการ/ }).click();

		await expect(page.getByText('ไม่พบรายการ')).toBeVisible();
	});

	test('3. HTTP 404: เซิร์ฟเวอร์ตอบ 404 และหน้าเว็บแจ้งสถานะ HTTP 404', async ({ page }) => {
		await page.route('**/week6/resources.json', async (route) => {
			await route.fulfill({
				status: 404,
				contentType: 'application/json',
				body: JSON.stringify({ message: 'Not Found' })
			});
		});

		await page.goto('/week6');
		await page.getByRole('button', { name: /โหลดรายการ/ }).click();

		await expect(page.getByText(/HTTP 404|404/)).toBeVisible();
	});

	test('4. network failure: เชื่อมต่อไม่ได้และหน้าเว็บแจ้งว่าเชื่อมต่อไม่ได้', async ({ page }) => {
		await page.route('**/week6/resources.json', async (route) => {
			await route.abort('failed');
		});

		await page.goto('/week6');
		await page.getByRole('button', { name: /โหลดรายการ/ }).click();

		await expect(page.getByText(/เชื่อมต่อไม่ได้/)).toBeVisible();
		await expect(page.getByText(/HTTP 404|404/)).toHaveCount(0);
	});

	test('5. invalid data: ข้อมูลผิดรูปแบบและไม่แสดงรายการที่ผิด', async ({ page }) => {
		await page.route('**/week6/resources.json', async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify([
					{ id: 'r-001', code: 'E-USB-C', name: 'Bad Item', isActive: 'yes' }
				])
			});
		});

		await page.goto('/week6');
		await page.getByRole('button', { name: /โหลดรายการ/ }).click();

		await expect(page.getByText(/ข้อมูล.*ผิดรูปแบบ|ผิดพลาด/)).toBeVisible();
		await expect(page.getByText('Bad Item')).toHaveCount(0);
	});
});