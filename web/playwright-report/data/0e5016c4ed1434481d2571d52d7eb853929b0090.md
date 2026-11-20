# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: starter.spec.ts >> starts a fresh sample cart after reloading
- Location: e2e/starter.spec.ts:28:0

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('จำนวนในตะกร้า: 0', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('จำนวนในตะกร้า: 0', { exact: true }) with timeout 5000ms
  - waiting for getByText('จำนวนในตะกร้า: 0', { exact: true })

```

```yaml
- text: จำนวนที่สนใจ
- spinbutton "จำนวนที่สนใจ": "2"
- button "ส่งข้อมูล"
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test.beforeEach(async ({ page }) => {
  4  |   await page.goto("/");
  5  | });
  6  | 
  7  | test("shows the sample catalog and navigates to it", async ({ page }) => {
  8  |   await expect(page).toHaveTitle(/Mini Ecommerce/);
  9  |   await expect(page.getByRole("heading", { name: "Mini Ecommerce", exact: true })).toBeVisible();
  10 |   await expect(page.getByRole("heading", { name: "สมุดบันทึก", exact: true })).toBeVisible();
  11 | 
  12 |   await page.getByRole("link", { name: "Catalog", exact: true }).click();
  13 | 
  14 |   await expect(page).toHaveURL(/\/#catalog$/);
  15 |   await expect(page.getByText("฿129.00", { exact: true })).toBeVisible();
  16 | });
  17 | 
  18 | test("increments the sample cart for each click", async ({ page }) => {
  19 |   const addItem = page.getByRole("button", { name: "เพิ่มสินค้าตัวอย่าง", exact: true });
  20 | 
  21 |   await expect(page.getByText("จำนวนในตะกร้า: 0", { exact: true })).toBeVisible();
  22 |   await addItem.click();
  23 |   await expect(page.getByText("จำนวนในตะกร้า: 1", { exact: true })).toBeVisible();
  24 |   await addItem.click();
  25 |   await expect(page.getByText("จำนวนในตะกร้า: 2", { exact: true })).toBeVisible();
  26 | });
  27 | 
  28 | test("starts a fresh sample cart after reloading", async ({ page }) => {
> 29 |   await expect(page.getByText("จำนวนในตะกร้า: 0", { exact: true })).toBeVisible();
     |                                                                    ^ Error: expect(locator).toBeVisible() failed
  30 |   await page.getByRole("button", { name: "เพิ่มสินค้าตัวอย่าง", exact: true }).click();
  31 |   await expect(page.getByText("จำนวนในตะกร้า: 1", { exact: true })).toBeVisible();
  32 | 
  33 |   await page.reload();
  34 | 
  35 |   await expect(page.getByText("จำนวนในตะกร้า: 0", { exact: true })).toBeVisible();
  36 | });
  37 | 
```