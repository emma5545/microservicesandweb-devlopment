# Week 5 Checkpoint Record — กลุ่มระบบจองห้อง

## สมาชิกในกลุ่ม
- Adisak Thaimmon (emma) — เลขที่ 39

---

## บันทึกผล Action 1 — วางแผนหน้าโครงงาน

| ชื่อ-รหัส / ชื่อเล่น-เลขที่ | จุดเริ่มต้นและสิ้นสุดของ User Flow | กรณีผิดพลาดและการตอบสนองของหน้าเว็บ | การตรวจ Business Rule (บริการ vs หน้าเว็บ) | สถานะ |
| :--- | :--- | :--- | :--- | :--- |
| **emma 39** (Adisak Thaimmon) | **เริ่ม:** ผู้จองเปิดหน้าเว็บเลือกห้อง (เช่น ห้อง 301) และช่วงเวลา<br>**จบ:** กดยืนยันการจองและเห็นผลลัพธ์การจองสำเร็จบนหน้าเว็บ | **กรณีเวลาทับกัน:** หน้าเว็บแจ้งว่า *"ช่วงเวลานี้ถูกจองแล้ว กรุณาเลือกเวลาอื่น"* และเปิดให้ผู้ใช้เปลี่ยนช่วงเวลาแล้วกดจองใหม่ได้ | **บริการ (Backend):** ตรวจสอบช่วงเวลาที่ส่งมากับรายการจองที่ยืนยันแล้วในฐานข้อมูลก่อนบันทึก<br>**หน้าเว็บ (Frontend):** รับผลตอบกลับและแสดงข้อความแจ้งเตือนให้ผู้ใช้เลือกเวลาอื่น | ผ่าน |

---

## บันทึกผล Action 2 — โหลดข้อมูลจำลอง

| ชื่อเล่น-เลขที่ | ผลรันคำสั่ง (`lint` / `typecheck` / `test:e2e`) | คำอธิบาย: บรรทัดรอ `response`, อ่าน JSON และทำไม `as CatalogItem[]` ไม่ตรวจข้อมูลจริง | สถานะ |
| :--- | :--- | :--- | :--- |
| **emma 39** | - `bun run lint`: ผ่าน (`0 errors, 0 warnings`)<br>- `bun run typecheck`: ผ่าน (`svelte-check found 0 errors and 0 warnings`)<br>- `bun run test:e2e -- e2e/week5-fetch.spec.ts`: ผ่าน (`1 passed`) | 1. **รอ Response:** `const response = await fetch(catalogUrl);` หยุดรอจนได้รับ HTTP response header<br>2. **อ่าน JSON:** `const items = (await response.json()) as CatalogItem[];` รออ่าน body และแปลงเป็นข้อมูล JS<br>3. **`as CatalogItem[]`:** เป็นเพียง Type assertion บอก TypeScript ตอน compile เท่านั้น ไม่ได้ตรวจโครงสร้างหรือชนิดข้อมูล JSON จริงขณะ runtime | ผ่าน |

---

## บันทึกผล Action 3 — ตรวจผลโหลดข้อมูล 4 กรณี

### ตารางผลการทดลอง 4 กรณี
| กรณีทดสอบ | HTTP Status (Network) | ผลลัพธ์ที่แสดงบนหน้าเว็บ |
| :--- | :--- | :--- |
| 1. โหลดสำเร็จ | `200` | แสดงรายการ `สมุด: 12900 สตางค์` และ `ปากกา: 2500 สตางค์` |
| 2. ข้อมูลว่าง `[]` | `200` | `ไม่มีรายการใน mock` |
| 3. ไฟล์ไม่พบ (404) | `404` | `HTTP error: 404` |
| 4. เชื่อมต่อไม่ได้ | ไม่มี HTTP response (`ERR_CONNECTION_REFUSED`) | `เชื่อมต่อไม่ได้ หรือไม่สามารถอ่านข้อมูล JSON ได้` |

### คำอธิบายรายบุคคลและผล `bun run check`
- **emma 39 (Adisak Thaimmon):**
  - **ความต่างระหว่าง `response.ok` กับ `catch`:** เมื่อเซิร์ฟเวอร์ตอบกลับสถานะ HTTP 404 ถือว่าเชื่อมต่อเซิร์ฟเวอร์สำเร็จ `fetch` จึงไม่โยน error เข้า `catch` แต่จะได้ `Response` ที่มี `response.ok === false` จึงต้องใช้ `if (!response.ok)` ตรวจสอบ ส่วนกรณีเชื่อมต่อไม่ได้ (Network error) ไม่มี HTTP response กลับมา `fetch` จะ reject และกระโดดเข้า `catch` ทันที
  - **ผลรัน `bun run check`:** ผ่าน 10 จาก 10 E2E tests (รวมถึง `e2e/week5-fetch.spec.ts`, `lint` และ `typecheck` ผ่านทั้งหมด) (`getByRole('link', { name: 'ตะกร้าตัวอย่าง' })` element not found ใน starter `+page.svelte`)
  - **สถานะงาน Week 5:** ผ่าน (คืนค่า `catalog.json` และ `catalogUrl` กลับเป็นค่าเดิมและทดสอบโหลดสำเร็จซ้ำเรียบร้อยแล้ว)
