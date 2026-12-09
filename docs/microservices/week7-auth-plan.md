# Week 7 Auth & Authorization Plan (Demo)

- **Status:** PROPOSED
- **Scope:** Demo authentication via session cookie (`demo_session`) and role-based authorization (`buyer`, `admin`) across two endpoints.
- **Endpoints:**
  1. `GET /api/v1/week7/demo/products`
  2. `GET /api/v1/week7/demo/admin/audit`

## Expected Behavior Matrix

| Endpoint | Session / Principal | Expected Status | Expected Body / Notes | Forbidden Data (Must Not Return) |
| --- | --- | --- | --- | --- |
| `GET /api/v1/week7/demo/products` | ไม่มี cookie | `401` | `{ "error": "UNAUTHENTICATED", ... }` | รายการสินค้า, ข้อมูลผู้ใช้ หรือข้อมูล admin audit |
| `GET /api/v1/week7/demo/products` | Session ไม่รู้จัก (`unknown`) | `401` | `{ "error": "UNAUTHENTICATED", ... }` | รายการสินค้า, ข้อมูลผู้ใช้ หรือข้อมูล admin audit |
| `GET /api/v1/week7/demo/products` | `buyer` (`buyer-01`) | `200` | รายการสินค้า (`items`) และ `userId` | ข้อมูล admin audit หรือข้อมูลลับ |
| `GET /api/v1/week7/demo/products` | `admin` (`admin-01`) | `200` | รายการสินค้า (`items`) และ `userId` | ข้อมูล credential / secret |
| `GET /api/v1/week7/demo/admin/audit` | ไม่มี cookie | `401` | `{ "error": "UNAUTHENTICATED", ... }` | ข้อมูล admin audit ใด ๆ |
| `GET /api/v1/week7/demo/admin/audit` | Session ไม่รู้จัก (`unknown`) | `401` | `{ "error": "UNAUTHENTICATED", ... }` | ข้อมูล admin audit ใด ๆ |
| `GET /api/v1/week7/demo/admin/audit` | `buyer` (`buyer-01`) | `403` | `{ "error": "FORBIDDEN", ... }` | ข้อมูล admin audit ใด ๆ (`allowed` ต้องไม่ปรากฏ) |
| `GET /api/v1/week7/demo/admin/audit` | `admin` (`admin-01`) | `200` | `{ "allowed": true }` | ข้อมูล credential / secret |

## Individual Explanation (Act 1)
- เมื่อ `buyer` ส่ง session cookie ที่ถูกต้อง (`demo_session=week7-test-buyer`) ระบบสามารถยืนยันตัวตน (**Authentication**) ได้ว่าเป็น `buyer-01` แล้ว แต่เมื่อเรียก `GET /api/v1/week7/demo/admin/audit` ระบบตรวจสอบสิทธิ์ (**Authorization**) พบว่า role เป็น `buyer` ซึ่งไม่มีสิทธิ์เข้าถึงทรัพยากรของ `admin` จึงตอบกลับ `403 Forbidden` (`FORBIDDEN`) และไม่คืนข้อมูล admin audit ใด ๆ (ต่างจาก `401 Unauthorized` ที่ใช้เมื่อยังไม่สามารถยืนยันตัวตนได้)
