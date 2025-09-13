# Hướng dẫn tích hợp API Order

## Tổng quan

Đã cập nhật hệ thống để sử dụng API thay vì localStorage cho việc quản lý đơn hàng.

## Flow hoạt động

### 1. Checkout.vue -> Payment.vue -> OrderSuccess.vue

1. **Checkout.vue**: 
   - Người dùng điền thông tin và click "ĐẶT HÀNG"
   - Call API `POST /api/extend/orders` để tạo đơn hàng
   - Redirect đến OrderSuccess với orderId

2. **OrderSuccess.vue**:
   - Load thông tin đơn hàng từ API `GET /api/extend/orders/{orderId}`
   - Hiển thị chi tiết đơn hàng

3. **AdminOrders.vue**:
   - Load danh sách đơn hàng từ API `GET /api/extend/orders`
   - Hiển thị trong bảng admin
   - Cập nhật trạng thái đơn hàng với API `PUT /api/extend/orders/{id}/status`

4. **CustomerOrders.vue** (Mới):
   - Khách hàng tra cứu đơn hàng bằng số điện thoại
   - Call API `GET /api/extend/orders/customer/{phone}`
   - Hiển thị danh sách đơn hàng của khách hàng

## API Endpoints

### 1. Tạo đơn hàng
```
POST /api/extend/orders
```

**Request:**
```json
{
  "customerInfo": {
    "name": "Nguyễn Văn A",
    "phone": "0123456789",
    "address": "123 Đường ABC",
    "province": "79",
    "district": "760",
    "ward": "26734",
    "notes": "Ghi chú"
  },
  "items": [
    {
      "productId": 1,
      "name": "BỘT NGŨ HẮC MÈ ĐEN",
      "price": 299000,
      "quantity": 2,
      "image": "/images/products/details/black/1.png"
    }
  ],
  "subTotal": 598000,
  "shippingFee": 20000,
  "total": 618000,
  "paymentMethod": "COD",
  "status": "pending"
}
```

**Response:**
```json
{
  "success": true,
  "orderId": "ORD202412250001",
  "message": "Đơn hàng đã được tạo thành công"
}
```

### 2. Lấy chi tiết đơn hàng
```
GET /api/extend/orders/{orderId}
```

**Response:**
```json
{
  "success": true,
  "order": {
    "id": "ORD202412250001",
    "customerInfo": {
      "name": "Nguyễn Văn A",
      "phone": "0123456789",
      "address": "123 Đường ABC",
      "province": "79",
      "district": "760",
      "ward": "26734"
    },
    "items": [
      {
        "id": 1,
        "name": "BỘT NGŨ HẮC MÈ ĐEN",
        "price": 299000,
        "quantity": 2
      }
    ],
    "subTotal": 598000,
    "shippingFee": 20000,
    "total": 618000,
    "status": "confirmed",
    "createdAt": "2024-12-25T10:30:00Z"
  }
}
```

### 3. Lấy danh sách đơn hàng (Admin)
```
GET /api/extend/orders
```

**Response:**
```json
{
  "success": true,
  "orders": [
    {
      "id": "ORD202412250001",
      "customerName": "Nguyễn Văn A",
      "phone": "0123456789",
      "createdAt": "2024-12-25T10:30:00Z",
      "address": "123 Đường ABC, Quận 1, TP.HCM",
      "status": "confirmed",
      "paymentMethod": "COD",
      "total": 618000
    }
  ]
}
```

### 4. Lấy đơn hàng theo số điện thoại khách hàng (Mới)
```
GET /api/extend/orders/customer/{phone}
```

**Response:**
```json
{
  "success": true,
  "orders": [
    {
      "id": "ORD202412250001",
      "customerName": "Nguyễn Văn A",
      "phone": "0123456789",
      "createdAt": "2024-12-25T10:30:00Z",
      "status": "confirmed",
      "total": 618000,
      "items": [
        {
          "name": "BỘT NGŨ HẮC MÈ ĐEN",
          "quantity": 2
        }
      ]
    }
  ]
}
```

### 5. Cập nhật trạng thái đơn hàng (Mới)
```
PUT /api/extend/orders/{orderId}/status
```

**Request:**
```json
{
  "status": "shipping"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Cập nhật trạng thái đơn hàng thành công"
}
```

## Cấu trúc Database

### Bảng Orders
```sql
CREATE TABLE orders (
  id VARCHAR(50) PRIMARY KEY,
  customer_phone VARCHAR(15),
  customer_name VARCHAR(100),
  customer_email VARCHAR(100),
  delivery_address TEXT,
  delivery_province VARCHAR(10),
  delivery_district VARCHAR(10),
  delivery_ward VARCHAR(10),
  subTotal DECIMAL(10,2),
  shipping_fee DECIMAL(10,2),
  total DECIMAL(10,2),
  payment_method ENUM('COD', 'TRANSFER'),
  status ENUM('PENDING', 'confirmed', 'shipping', 'delivered', 'cancelled'),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Bảng Order Items
```sql
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(50),
  product_id INT,
  product_name VARCHAR(200),
  product_price DECIMAL(10,2),
  quantity INT,
  total_price DECIMAL(10,2),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);
```

## Components mới

### CustomerOrders.vue
- Trang tra cứu đơn hàng cho khách hàng
- Tìm kiếm theo số điện thoại
- Hiển thị danh sách đơn hàng với trạng thái
- Link đến trang chi tiết đơn hàng

### Cập nhật AdminOrders.vue
- Thêm dropdown để cập nhật trạng thái đơn hàng
- Call API `PUT /api/extend/orders/{id}/status`
- Reload danh sách sau khi cập nhật

## Error Handling

- Nếu API fail, hệ thống sẽ fallback về localStorage
- Hiển thị loading state và error state
- Có nút "Thử lại" khi gặp lỗi
- Validation cho số điện thoại

## Testing

1. Tạo đơn hàng từ Checkout
2. Kiểm tra OrderSuccess hiển thị đúng
3. Kiểm tra AdminOrders có hiển thị đơn hàng mới
4. Test cập nhật trạng thái trong AdminOrders
5. Test tra cứu đơn hàng trong CustomerOrders
6. Test với API server offline để đảm bảo fallback hoạt động

## Notes

- API base URL: `http://localhost:8080`
- Mock data được cung cấp trong `src/utils/api.js` khi API chưa sẵn sàng
- Tất cả API calls được log để debug
- Status values: `pending`, `confirmed`, `shipping`, `delivered`, `cancelled` 