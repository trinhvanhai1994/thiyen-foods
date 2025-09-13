# Giải quyết vấn đề Cache Ảnh trên Mobile

## Vấn đề
Khi mở cùng một trang sản phẩm trên 2 tab khác nhau của mobile browser:
- Tab 1: Hiển thị ảnh bình thường
- Tab 2: Không hiển thị được ảnh sản phẩm

## Nguyên nhân
1. **Browser Cache**: Các tab khác nhau có thể có cache khác nhau
2. **Lazy Loading**: Ảnh có thể không load đúng cách trên mobile
3. **URL ảnh không nhất quán**: Có thể có vấn đề với cách tạo URL ảnh

## Giải pháp đã thực hiện

### 1. Cache-Busting cho ảnh
- Thêm function `getImageUrlWithCacheBusting()` trong `src/utils/api.js`
- Thêm timestamp vào URL ảnh để tránh cache: `?t=1234567890`
- Áp dụng cho tất cả ảnh từ API

### 2. Cải thiện xử lý ảnh trong ProductDetail.vue
- Thêm `imageReloadKey` để force reload ảnh
- Thêm `@error="handleImageError"` cho tất cả thẻ `<img>`
- Thêm `:key` với timestamp để force re-render
- Thêm function `reloadImages()` để reload ảnh khi cần

### 3. Event Listeners cho Mobile
- Thêm `window.addEventListener('focus')` để reload ảnh khi tab được focus
- Thêm `document.addEventListener('visibilitychange')` để reload ảnh khi tab hiển thị

### 4. API Headers
- Thêm headers chống cache trong API calls:
  ```javascript
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  'Pragma': 'no-cache',
  'Expires': '0',
  ```

### 5. CSS Improvements
- Thêm CSS để cải thiện rendering ảnh trên mobile:
  ```css
  img {
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
    backface-visibility: hidden;
    transform: translateZ(0);
    -webkit-font-smoothing: antialiased;
  }
  ```

### 6. Error Handling
- Thêm function `handleImageError()` để xử lý lỗi ảnh
- Tự động thay thế ảnh lỗi bằng placeholder

### 7. Debug Tools
- Thêm function `debugImageStatus()` để kiểm tra trạng thái ảnh
- Thêm debug button (chỉ hiển thị trong development mode)

## Cách sử dụng

### Để test fix:
1. Mở trang sản phẩm trên mobile
2. Mở tab mới với cùng URL
3. Kiểm tra xem ảnh có hiển thị đúng không
4. Chuyển đổi giữa các tab để test

### Để debug:
1. Mở Developer Tools
2. Click button "Debug Images" (chỉ có trong dev mode)
3. Kiểm tra console logs

## Files đã thay đổi:
- `src/views/ProductDetail.vue`
- `src/utils/api.js`
- `IMAGE_CACHE_FIX.md` (file này)

## Kết quả mong đợi:
- Ảnh sẽ load đúng trên tất cả các tab
- Cache được xử lý đúng cách
- Error handling tốt hơn
- Performance được cải thiện trên mobile 