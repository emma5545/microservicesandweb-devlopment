# Week 5 Mock Contract — Catalog Fixture

- **Endpoint (Web-owned static mock):** `/week5/catalog.json`
- **ไฟล์ต้นทาง:** `web/static/week5/catalog.json`
- **สถานะ:** ใช้สำหรับฝึกฝั่ง Web เท่านั้น ยังไม่ใช่ Microservice API Contract จริง

## โครงสร้างข้อมูล (`CatalogItem`)
| Field | Type | คำอธิบาย |
| :--- | :--- | :--- |
| `id` | `string` | รหัสอ้างอิงสินค้า |
| `name` | `string` | ชื่อสินค้า |
| `unitPriceSatang` | `number` | ราคาต่อหน่วย (หน่วยสตางค์) |
