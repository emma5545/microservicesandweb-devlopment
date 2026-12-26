# แผนหน้าเว็บ Week 7

## Route plan

| URL | ไฟล์หน้า | เมนูร่วม / layout | แหล่งข้อมูล | สิ่งที่คาดว่าเห็น |
| --- | --- | --- | --- | --- |
| /week7 | web/src/routes/week7/+page.svelte | +layout.svelte | /week7/resources.json (web/static/week7/resources.json) | รายการข้อมูลและปุ่มทดลอง login/logout |
| /week7/account | web/src/routes/week7/account/+page.svelte | +layout.svelte | ไม่มีข้อมูลรายการ | ข้อความหน้าบัญชีตัวอย่าง |

## Page outline

- /week7: เมนู, ชื่อหน้า, ปุ่มทดลอง, ข้อความสถานะ และรายการข้อมูล
- /week7/account: เมนู, ชื่อหน้าบัญชี และข้อความหน้าตัวอย่าง

## DOM map

- /week7: nav และลิงก์ a จาก +layout.svelte; main มี h1, button, p และ ul ที่มี li
- /week7/account: nav และลิงก์ a จาก +layout.svelte; main มี h1 และ p

## คำอธิบายแผน

- หน้าบัญชีอยู่ในโฟลเดอร์ใด: `/week7/account` มาจากโฟลเดอร์ `account` ภายใต้ `web/src/routes/week7`
- เหตุใดเมนูจึงอยู่ใน layout: เมนูอยู่ใน `+layout.svelte` เพราะทั้งสองหน้าใช้เมนูเดียวกัน
- ปุ่ม login เป็นตัวอย่างสำหรับหน้าจอ ยังไม่ได้ตรวจสิทธิ์จริง (reload แล้วกลับค่าเริ่มต้น)

## Action 2 — ผลและการตรวจโค้ด

- ไฟล์ที่สร้าง/แก้: `web/src/lib/week7/resource.ts`, `web/src/routes/week7/+page.ts`, `web/src/routes/week7/+layout.svelte`, `web/src/routes/week7/+page.svelte`, `web/src/routes/week7/account/+page.svelte`, `web/static/week7/resources.json`
- การโหลดและตรวจรูปแบบ: `+page.ts` เรียก `fetch('/week7/resources.json')` ตรวจ `res.ok` แล้วตรวจด้วย `isResourceList` ก่อนส่งให้หน้า
- ข้อจำกัด demo login: ใช้ `$state` บนหน้าจอเท่านั้น ยังไม่มี session หรือการตรวจสิทธิ์จริง
- ผลตรวจ diff / สถานะ: ยังไม่ได้ตรวจ

## Action 3 — ผลทดสอบ E2E และ check

| รายการ / คำสั่ง | วันที่ | ผลที่คาด | ผลจริง |
| --- | --- | --- | --- |
| `bun run check` (ใน `web/`) | - | ผ่านไม่มี type/Svelte error | ยังไม่ได้ตรวจ |
| Playwright E2E (`week7-routing-load.spec.ts`) | - | ผ่านทั้งหน้าปกติ, toggle login/logout, `/week7/account` และ 4 กรณี mock | ยังไม่ได้ตรวจ |
| `bun run check` หลัง merge `main` | - | ผ่านหลังรวม branch | ยังไม่ได้ตรวจ |

## ประยุกต์กับโครงงาน

- Route ตัวอย่าง: `/products` แสดงรายการสินค้าตัวอย่างจาก mock ให้ผู้ซื้อ
- ข้อควรระวัง: การซ่อนปุ่มหรือเปิด/ปิดหน้าใน UI ไม่ใช่การตรวจสิทธิ์จริง ต้องตรวจฝั่ง server/API เมื่อเชื่อมระบบจริง

## คำถามตรวจความเข้าใจรายบุคคล

1. `/week7/account` ตรงกับ `web/src/routes/week7/account/+page.svelte`; `+layout.svelte` ใช้แสดงเมนูและโครงสร้างร่วมของ `/week7` และ route ย่อย
2. `+page.ts` ใช้ universal load จึงทำงานได้ทั้งบน server (เปิดหน้าแรก/SSR) และ browser (เปลี่ยนหน้าภายในเว็บ/CSR)
3. การตรวจรูปแบบ JSON ก่อนแสดงช่วยป้องกัน error ตอน render และแยกเคสข้อมูลผิดรูปแบบออกจากรายการว่างหรือข้อมูลปกติ
4. ปุ่ม login/logout ตัวอย่างและการซ่อนปุ่มเป็นเพียง state ฝั่ง client ที่แก้หรือ reload ได้ ไม่มีการยืนยันตัวตนหรือตรวจสิทธิ์จริง