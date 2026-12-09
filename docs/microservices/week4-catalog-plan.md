# Week 4 - Catalog API Plan

## 1. Objective
วางแผนการรับ Request และผลตอบกลับ (Response) ของ API รายการสินค้า ก่อนนำไปพัฒนาใน Act 2 โดยอ้างอิง API Contract จาก Week 3

## 2. API Information

- API Name: Catalog API
- Version: v1
- Status: PROPOSED
- Owner: Microservice
- HTTP Method: GET
- Endpoint: `/api/v1/catalog/products`

## 3. Request Design

### 3.1 Get All Products

- Request: `GET /api/v1/catalog/products`
- Request Body: ไม่มี
- Query Parameter: ไม่มี
- Expected Result: ส่งข้อมูลสินค้าทั้งหมดกลับมา

### 3.2 Filter Available Products

- Request: `GET /api/v1/catalog/products?available=true`
- Request Body: ไม่มี
- Query Parameter: `available=true`
- Expected Result: ส่งเฉพาะสินค้าที่พร้อมจำหน่าย

### 3.3 Filter Unavailable Products

- Request: `GET /api/v1/catalog/products?available=false`
- Request Body: ไม่มี
- Query Parameter: `available=false`
- Expected Result: ส่งเฉพาะสินค้าที่ไม่พร้อมจำหน่าย

### 3.4 Invalid Query Parameter

- Request: `GET /api/v1/catalog/products?available=yes`
- Request Body: ไม่มี
- Query Parameter: `available=yes`
- Expected Result: ส่ง Validation Error เนื่องจากค่าไม่ถูกต้อง

## 4. Query Parameter Specification

| Field | Type | Required | Description |
|---|---|---|---|
| available | boolean | No | ใช้กรองสินค้าตามสถานะการจำหน่าย |

เงื่อนไข:
- ไม่ระบุ available: แสดงสินค้าทั้งหมด
- available=true: แสดงสินค้าที่พร้อมจำหน่าย
- available=false: แสดงสินค้าที่ไม่พร้อมจำหน่าย
- ค่าอื่นนอกเหนือจาก true หรือ false: ส่ง Validation Error

## 5. Response Design

### 5.1 Success Response

โครงสร้าง Response:

```json
{
  "data": [
    {
      "id": "pencil",
      "name": "ดินสอ",
      "priceSatang": 1200,
      "available": true
    }
  ]
}
```

Response สำหรับการกรองสินค้าจะส่งเฉพาะรายการที่ตรงกับเงื่อนไข available

### 5.2 Empty Response

กรณีไม่มีสินค้าในผลลัพธ์ ให้ใช้โครงสร้าง:

```json
{
  "data": []
}
```

หมายเหตุ: เป็นโครงสร้างที่เสนอไว้สำหรับกรณีไม่มีผลลัพธ์

## 6. Error Response

กรณีส่งค่า available ไม่ถูกต้อง:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "available must be true or false",
    "details": [
      {
        "field": "available",
        "reason": "invalid_value"
      }
    ]
  }
}
```

## 7. Field and Data Types

| Field | Data Type | Description |
|---|---|---|
| data | Array | รายการสินค้า |
| id | String | รหัสสินค้า |
| name | String | ชื่อสินค้า |
| priceSatang | Number | ราคาสินค้าหน่วยสตางค์ |
| available | Boolean | สถานะความพร้อมจำหน่าย |
| error | Object | ข้อมูลข้อผิดพลาด |
| code | String | รหัสข้อผิดพลาด |
| message | String | ข้อความอธิบายข้อผิดพลาด |
| details | Array | รายละเอียดข้อผิดพลาด |
| field | String | ชื่อ Field ที่เกิดข้อผิดพลาด |
| reason | String | สาเหตุของข้อผิดพลาด |

## 8. Business Rules

1. API ใช้ HTTP GET ในการดึงข้อมูลสินค้า
2. ไม่ต้องส่ง Request Body
3. Query Parameter available เป็นตัวเลือก ไม่จำเป็นต้องระบุ
4. available รองรับค่า true และ false เท่านั้น
5. หากไม่ระบุ available ต้องแสดงสินค้าทั้งหมด
6. หากส่งค่า available ไม่ถูกต้อง ต้องส่ง Validation Error

## 9. Implementation Plan for Act 2

1. พัฒนา GET Endpoint ตาม API Contract
2. เตรียมข้อมูลรายการสินค้า
3. รองรับการดึงสินค้าทั้งหมด
4. รองรับการกรองสินค้าด้วย available
5. ตรวจสอบค่า Query Parameter
6. จัดการ Validation Error
7. ทดสอบ Request และ Response ทั้ง 4 กรณี

## 10. Scope

- Act 1 ทำเฉพาะการวางแผน API
- ใช้ API Contract จาก Week 3 เป็นข้อมูลตั้งต้น
- ยังไม่แก้ไข Source Code ของ API
- การพัฒนาและทดสอบจริงจะดำเนินการใน Act 2