# Hướng dẫn Debug API Response

## Vấn đề hiện tại

API call thành công nhưng gặp lỗi "Invalid response format" vì code đang mong đợi format response cụ thể nhưng API thực tế trả về format khác.

## Các format response được hỗ trợ

### 1. Get Orders (AdminOrders.vue)

**Hỗ trợ các format:**
```javascript
// Format 1: {success: true, orders: [...]}
{
  "success": true,
  "orders": [...]
}

// Format 2: [...] (direct array)
[...]

// Format 3: {data: [...]}
{
  "data": [...]
}

// Format 4: {orders: [...]}
{
  "orders": [...]
}
```

### 2. Get Order by ID (OrderSuccess.vue)

**Hỗ trợ các format:**
```javascript
// Format 1: {success: true, order: {...}}
{
  "success": true,
  "order": {...}
}

// Format 2: {data: {...}}
{
  "data": {...}
}

// Format 3: {order: {...}}
{
  "order": {...}
}

// Format 4: {...} (direct order object)
{
  "id": "...",
  "customerInfo": {...},
  "items": [...]
}
```

### 3. Create Order (Checkout.vue)

**Hỗ trợ các format:**
```javascript
// Format 1: {success: true, orderId: "..."}
{
  "success": true,
  "orderId": "ORD123456"
}

// Format 2: {data: {orderId: "..."}}
{
  "data": {
    "orderId": "ORD123456"
  }
}

// Format 3: {orderId: "..."}
{
  "orderId": "ORD123456"
}

// Format 4: {id: "..."}
{
  "id": "ORD123456"
}
```

### 4. Update Order Status (AdminOrders.vue)

**Hỗ trợ các format:**
```javascript
// Format 1: {success: true, message: "..."}
{
  "success": true,
  "message": "Cập nhật thành công"
}

// Format 2: {data: {success: true, message: "..."}}
{
  "data": {
    "success": true,
    "message": "Cập nhật thành công"
  }
}

// Format 3: {message: "..."}
{
  "message": "Cập nhật thành công"
}

// Format 4: "success message" (string)
"Cập nhật thành công"
```

### 5. Get Orders by Customer (CustomerOrders.vue)

**Hỗ trợ các format:**
```javascript
// Format 1: {success: true, orders: [...]}
{
  "success": true,
  "orders": [...]
}

// Format 2: [...] (direct array)
[...]

// Format 3: {data: [...]}
{
  "data": [...]
}

// Format 4: {orders: [...]}
{
  "orders": [...]
}
```

## Debug Steps

### 1. Kiểm tra Console Logs

Mở Developer Tools (F12) và xem Console tab để thấy:
- API Call URL
- API Response data
- API Response Type
- API Response Keys

### 2. Kiểm tra Network Tab

Trong Network tab, tìm request đến `/api/extend/orders` và xem:
- Request payload
- Response data
- Response headers

### 3. Test với Postman/Insomnia

Test API endpoints trực tiếp để xem response format thực tế:

```
GET http://localhost:8080/api/extend/orders
POST http://localhost:8080/api/extend/orders
GET http://localhost:8080/api/extend/orders/{id}
PUT http://localhost:8080/api/extend/orders/{id}/status
GET http://localhost:8080/api/extend/orders/customer/{phone}
```

## Cách sửa lỗi

### Nếu API trả về format khác:

1. **Xem console logs** để biết format thực tế
2. **Cập nhật code** trong component tương ứng
3. **Thêm format mới** vào danh sách hỗ trợ

### Ví dụ cập nhật:

```javascript
// Thêm format mới vào AdminOrders.vue
if (response && response.result && Array.isArray(response.result)) {
  // Format: {result: [...]}
  orders.value = response.result
}
```

## Expected Data Structure

### Order Object Structure:
```javascript
{
  id: "ORD123456",
  customerName: "Nguyễn Văn A",
  phone: "0123456789",
  createdAt: "2024-12-25T10:30:00Z",
  address: "123 Đường ABC, Quận 1, TP.HCM",
  status: "confirmed", // pending, confirmed, shipping, delivered, cancelled
  paymentMethod: "COD", // COD, TRANSFER
  total: 618000,
  items: [
    {
      id: 1,
      name: "BỘT NGŨ HẮC MÈ ĐEN",
      price: 299000,
      quantity: 2
    }
  ]
}
```

## Troubleshooting

### Lỗi "Invalid response format":
1. Kiểm tra console logs
2. Xem Network tab response
3. Cập nhật code để hỗ trợ format mới

### Lỗi "Cannot read property of undefined":
1. Kiểm tra response structure
2. Thêm null checks
3. Cập nhật field mapping

### API không trả về data:
1. Kiểm tra API endpoint
2. Kiểm tra request payload
3. Kiểm tra server logs 