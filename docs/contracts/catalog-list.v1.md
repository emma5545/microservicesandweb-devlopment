# API รายการสินค้า
สถานะ: PROPOSED
รุ่น: v1
เจ้าของข้อเสนอ: Microservice

คำขอ: GET /api/v1/catalog/products
Request body: ไม่ส่ง
Query:ไม่ใส่

 field
{
  "data": [
    { "id": "pencil", "name": "ดินสอ", "priceSatang": 1200, "available": true }
    { "id": "ruler", "name": "ไม้บรรทัด", "priceSatang": 2000, "available": false }
    { "id": "eraser", "name": "ยางลบ", "priceSatang": 800, "available": true }
    { "id": "sharpener", "name": "กบเหลาดินสอ", "priceSatang": 1500, "available": false }
  ]
}


คำขอ: GET /api/v1/catalog/products?available=
Request body: ไม่ส่ง
Query:ไม่ใส่

 field
{
  "data": [
    { "id": "pencil", "name": "ดินสอ", "priceSatang": 1200, "available": true }
    { "id": "ruler", "name": "ไม้บรรทัด", "priceSatang": 2000, "available": false }
    { "id": "eraser", "name": "ยางลบ", "priceSatang": 800, "available": true }
    { "id": "sharpener", "name": "กบเหลาดินสอ", "priceSatang": 1500, "available": false }
  ]
}