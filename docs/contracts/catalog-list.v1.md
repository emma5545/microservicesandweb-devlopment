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


คำขอ: GET /api/v1/catalog/products?available=true
Request body: ไม่ส่ง
Query:true

 field
{
  "data": [
    { "id": "pencil", "name": "ดินสอ", "priceSatang": 1200, "available": true }
    { "id": "eraser", "name": "ยางลบ", "priceSatang": 800, "available": true }
  ]
}

คำขอ: GET /api/v1/catalog/products?available=false
Request body: ไม่ส่ง
Query:false

 field
{
  "data": [
    { "id": "ruler", "name": "ไม้บรรทัด", "priceSatang": 2000, "available": false }
    { "id": "sharpener", "name": "กบเหลาดินสอ", "priceSatang": 1500, "available": false }
  ]
}

คำขอ: GET /api/v1/catalog/products?available=yes
Request body: {
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "available must be true or false",
    "details": [{"field":"available", "reason":"invalid_value"}]
  }
}

Query:yes

field :ไม่มีเพราะ error