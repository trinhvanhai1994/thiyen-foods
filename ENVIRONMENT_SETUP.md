# Hướng dẫn cấu hình môi trường

## Các lệnh chạy ứng dụng

### Development (Local)
```bash
# Chạy development server với API localhost:8080
npm run dev
```

### Development với Production Config
```bash
# Chạy development server nhưng sử dụng cấu hình production
npm run dev:prod
```

### Build cho Production
```bash
# Build ứng dụng cho production
npm run build:prod
```

### Preview Production Build
```bash
# Xem trước build production
npm run preview:prod
```

## Cấu hình API Endpoints

### Local Development
- **File**: `env.local`
- **API Base URL**: `https://your-domain`
- **Sử dụng khi**: Phát triển với backend local

### Production
- **File**: `env.production`
- **API Base URL**: `https://your-domain` (tạm thời)
- **Sử dụng khi**: Deploy lên production

## Xử lý lỗi API

Khi API server chưa sẵn sàng, ứng dụng sẽ:
1. Hiển thị lỗi trong console
2. Tự động trả về mock data để test UI
3. Không crash ứng dụng

## Mock Data

Khi API không khả dụng, ứng dụng sẽ trả về:
- **Danh sách sản phẩm**: 4 sản phẩm mẫu
- **Chi tiết sản phẩm**: Dữ liệu mẫu theo ID

## Chuyển đổi API Production

Khi server production sẵn sàng, cập nhật file `env.production`:
```env
VITE_API_BASE_URL=https://www.your-domain.click
```

## Troubleshooting

### Lỗi "Failed to fetch"
- Kiểm tra API server có đang chạy không
- Kiểm tra CORS configuration
- Kiểm tra network connectivity

### Lỗi "Unknown cli config --mode"
- Sử dụng `npm run dev:prod` thay vì `npm run dev -- --mode production`

### API không trả về dữ liệu
- Kiểm tra console để xem mock data có được trả về không
- Kiểm tra endpoint có đúng không 