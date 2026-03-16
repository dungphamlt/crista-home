# Crista Home API

NestJS backend cho website bán hàng Crista Home.

## Cài đặt

```bash
npm install
cp .env.example .env
# Chỉnh sửa .env với MongoDB URI, JWT_SECRET, Gmail SMTP
```

## Chạy

```bash
# Development
npm run dev

# Production
npm run build && npm run start:prod
```

## Tạo Admin đầu tiên

Gọi API để tạo tài khoản admin:

```bash
curl -X POST http://localhost:3002/auth/seed-admin \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@cristahome.com","password":"your-password","name":"Admin"}'
```

Sau đó đăng nhập:

```bash
curl -X POST http://localhost:3002/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@cristahome.com","password":"your-password"}'
```

## API Endpoints

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|------|
| GET | / | - | Health check |
| POST | /auth/login | - | Đăng nhập admin |
| POST | /auth/seed-admin | - | Tạo admin (chỉ dùng lần đầu) |
| GET | /categories | - | Danh sách danh mục |
| GET | /categories/slug/:slug | - | Chi tiết danh mục theo slug |
| GET | /products | - | Danh sách sản phẩm (có filter) |
| GET | /products/featured | - | Sản phẩm nổi bật |
| GET | /products/new | - | Sản phẩm mới |
| GET | /products/slug/:slug | - | Chi tiết sản phẩm |
| POST | /orders | - | Tạo đơn hàng |
| GET | /coupons/validate?code=&amount= | - | Kiểm tra mã giảm giá |
| GET | /reviews/product/:id | - | Đánh giá sản phẩm |
| POST | /reviews | - | Gửi đánh giá |
| GET | /blogs | - | Danh sách bài viết |
| GET | /blogs/slug/:slug | - | Chi tiết bài viết |
| GET | /banners | - | Danh sách banner |

Các endpoint có `JwtAuthGuard` cần header: `Authorization: Bearer <token>`
