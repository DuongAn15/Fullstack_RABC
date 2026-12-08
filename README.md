# Fullstack RBAC

Ứng dụng quản lý người dùng và phân quyền theo vai trò (RBAC).
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend**: React 18, Axios, Babel (CDN) trong `frontend/index.html`, hỗ trợ responsive desktop và di động

## Triển khai online

- **Frontend (GitHub Pages)**: https://rabc.it2tranduongan20235256.id.vn (tự động đóng gói và xuất bản từ nhánh `main` qua `.github/workflows/pages.yml`)
- **Backend API (Render Free)**: https://api.rabc.it2tranduongan20235256.id.vn/api/v1 (khai báo qua `render.yaml`)
- **Health check**: https://api.rabc.it2tranduongan20235256.id.vn/health (`GET /health` trả HTTP `200`, `{"status":"ok"}`)

## Cấu trúc thư mục

```text
.github/workflows/pages.yml   # Workflow build & deploy GitHub Pages
backend/
  .env.example                # Mẫu biến môi trường (PORT, MONGODB_URI, JWT_SECRET, CORS_ORIGINS)
  models.js                   # Schema User, Role, Permission
  package.json
  seed.js                     # Khởi tạo quyền, vai trò và tài khoản ban đầu
  server.js                   # REST API & kiểm tra phân quyền RBAC
frontend/index.html           # Giao diện quản trị người dùng, vai trò và hồ sơ
postman_collection.json       # Bộ kịch bản kiểm thử T01–T24
render.yaml                   # Cấu hình Web Service trên Render
README.md
```

## Khởi chạy local

1. Cài Node.js (v18+) và chuẩn bị MongoDB (local hoặc MongoDB Atlas). Trong `backend/`, sao chép `.env.example` thành `.env` và cấu hình `MONGODB_URI`, `JWT_SECRET`, `ACCESS_TOKEN_TTL`, `CORS_ORIGINS`.
2. Cài đặt và khởi chạy backend trong thư mục `backend/`:
   ```bash
   npm install
   npm run seed
   npm start
   ```
3. Phục vụ thư mục `frontend/` qua HTTP (không mở trực tiếp bằng `file://` để tránh lỗi CORS và giữ đúng `hostname`):
   ```bash
   python3 -m http.server 5500 --directory frontend
   ```
   Sau đó truy cập http://localhost:5500 (hoặc http://127.0.0.1:5500). Frontend tự gọi API local `http://localhost:3001/api/v1` khi chạy trên `localhost`/`127.0.0.1`, và gọi API online với các hostname khác.
4. Dữ liệu seed mặc định (chỉ dùng cho môi trường dev/test):
   - Tài khoản: `admin@sis.hust.edu.vn` (*Quản trị viên hệ thống*), `manager@sis.hust.edu.vn` (*Quản lý người dùng*), `auditor@sis.hust.edu.vn` (*Kiểm toán viên*), `member@sis.hust.edu.vn` (*Thành viên*), `nguyen.trogiang@example.test` (*Trợ giảng*); mật khẩu chung `Admin@2026`.
   - `seed.js` chỉ thêm tài khoản chưa tồn tại và không ghi đè mật khẩu của tài khoản đã có.
   - Trường số điện thoại (không bắt buộc) kiểm tra theo chuẩn E.164 (ví dụ `+84912345678`).

### Seed dữ liệu cho môi trường production

Đặt `SEED_USERS_FILE` trỏ tới tệp JSON riêng nằm ngoài repository (mảng các đối tượng gồm `email`, `fullName`, `password`, `roleCodes`, trong đó có ít nhất một tài khoản `super-admin` và không dùng mật khẩu demo):

```bash
NODE_ENV=production SEED_USERS_FILE=/duong-dan-rieng/users.json npm run seed
```

## Kiểm thử (T01–T24)

Collection `postman_collection.json` gồm thư mục **Chuẩn bị** (tự động lấy token và ID) và 24 ca kiểm thử **T01–T24** (74 assertions):
- Các biến sử dụng: `baseUrl` (mặc định `http://localhost:3001/api/v1`), `adminEmail`, `adminPassword`, `managerEmail`, `managerPassword`, `auditorEmail`, `auditorPassword`, `memberEmail`, `memberPassword`, `customRoleCode` (mặc định `tro-giang`).
- T15 tạm gỡ và khôi phục lại vai trò của `user-manager`; T17 xóa mềm người dùng thử nghiệm được tạo ở T06. Chỉ chạy trên database kiểm thử.

Có thể chạy bằng **Postman Collection Runner** hoặc **Newman CLI**:

```bash
npx newman run postman_collection.json \
  --env-var "baseUrl=http://localhost:3001/api/v1" \
  --env-var "adminEmail=admin@sis.hust.edu.vn" \
  --env-var "adminPassword=Admin@2026" \
  --env-var "managerEmail=manager@sis.hust.edu.vn" \
  --env-var "managerPassword=Admin@2026" \
  --env-var "auditorEmail=auditor@sis.hust.edu.vn" \
  --env-var "auditorPassword=Admin@2026" \
  --env-var "memberEmail=member@sis.hust.edu.vn" \
  --env-var "memberPassword=Admin@2026" \
  --env-var "customRoleCode=tro-giang"
```
