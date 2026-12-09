# Week 7 Auth Demo API Contract (v1)

- **Status:** PROPOSED
- **Note:** ข้อเสนอสำหรับ demo ใน Week 7 เท่านั้น ยังไม่ใช่ contract ที่ผู้สอนยอมรับหรือส่งให้ฝั่ง Web ใช้งานจริง

## Error Format
- **`401 Unauthorized` (ยังไม่ยืนยันตัวตน / ไม่มี session หรือ session ไม่รู้จัก):**
  ```json
  {
    "error": "UNAUTHENTICATED",
    "message": "Authentication required"
  }
  ```
- **`403 Forbidden` (ทราบตัวตนแล้ว แต่ไม่มีสิทธิ์):**
  ```json
  {
    "error": "FORBIDDEN",
    "message": "Admin access required"
  }
  ```

## Endpoints

### 1. `GET /api/v1/week7/demo/products`
- **ไม่มี cookie / `demo_session=unknown`:** `401` (`UNAUTHENTICATED`) — ห้ามส่งรายการสินค้าหรือข้อมูลผู้ใช้
- **`buyer` (`demo_session=week7-test-buyer`):** `200` — คืน `userId` และรายการสินค้า (`items`)
- **`admin` (`demo_session=week7-test-admin`):** `200` — คืน `userId` และรายการสินค้า (`items`)

### 2. `GET /api/v1/week7/demo/admin/audit`
- **ไม่มี cookie / `demo_session=unknown`:** `401` (`UNAUTHENTICATED`) — ห้ามส่งข้อมูล admin audit
- **`buyer` (`demo_session=week7-test-buyer`):** `403` (`FORBIDDEN`) — ห้ามส่งข้อมูล admin audit หรือฟิลด์ `allowed`
- **`admin` (`demo_session=week7-test-admin`):** `200` — คืน `{ "allowed": true }`
