# Fullstack RBAC

Ứng dụng bài tập quản lý người dùng và phân quyền. Backend: Express, MongoDB, Mongoose, JWT; frontend: React CDN và Axios.

## Khởi chạy

1. Cài Node.js và chạy MongoDB. Trong `backend`, sao chép `.env.example` thành `.env`, cấu hình `MONGODB_URI`, `JWT_SECRET` và `CORS_ORIGINS`.
2. Chạy `npm install`, `npm run seed`, rồi `npm start` trong thư mục `backend`.
3. Phục vụ `frontend/` qua HTTP, ví dụ `python3 -m http.server 5500 --directory frontend`, rồi mở http://localhost:5500. Không mở bằng `file://`. Nếu đổi cổng hoặc origin, cập nhật `CORS_ORIGINS`. Frontend tự chọn API local khi chạy trên localhost/127.0.0.1, và dùng API online với các hostname khác.
4. Tài khoản mẫu: `admin@sis.hust.edu.vn`, `manager@sis.hust.edu.vn`, `auditor@sis.hust.edu.vn`, `member@sis.hust.edu.vn`; mật khẩu `Admin@2026`. Đây là dữ liệu minh họa: sửa `backend/seed.js` theo thông tin thật được yêu cầu trong đề. Seed không xóa dữ liệu cũ, và không ghi đè mật khẩu hay thông tin tài khoản đã tồn tại.

Danh mục quyền và vai trò hệ thống được seed lại theo ma trận đề bài. Không dùng secret hoặc mật khẩu minh họa cho môi trường thật. Các thư viện frontend tải từ CDN nên cần kết nối mạng khi mở trang.

## Kiểm thử

Import `postman_collection.json` vào Postman, cấu hình biến collection theo hướng dẫn trong mô tả collection. Các test thay đổi dữ liệu: dùng cơ sở dữ liệu thử nghiệm và chạy theo thứ tự. Cần chuẩn bị ảnh chụp ba vai trò thực tế để nộp.

Collection có thư mục **Chuẩn bị** để lấy token và ID. Trong Postman, đặt `baseUrl` (mặc định `http://localhost:3001/api/v1`) và các biến `adminEmail`, `adminPassword`, `managerEmail`, `managerPassword`, `auditorEmail`, `auditorPassword`, `memberEmail`, `memberPassword`. Đặt `customRoleCode` nếu vai trò tùy chỉnh đang được gán khác `tro-giang`. Chạy cả collection từ đầu trên database kiểm thử. T15 tạm thu hồi vai trò quản lý và khôi phục lại ở request kế tiếp. T17 xóa mềm người dùng thử nghiệm. Seed minh họa có một tài khoản trợ giảng mang vai trò `tro-giang`, dùng để chuẩn bị T21 và T22.

Để nạp danh sách thật, đặt `SEED_USERS_FILE` trỏ tới một file JSON riêng nằm ngoài repository. File chứa mảng đối tượng có `email`, `fullName`, `password`, `roleCodes`. Đặt người nộp bài với `roleCodes: ["super-admin"]` ở đầu mảng. Khi seed database online, chạy `NODE_ENV=production SEED_USERS_FILE=/duong-dan-rieng/users.json npm run seed` trong `backend/` với `MONGODB_URI` của database đó. Lệnh này chỉ thêm tài khoản chưa tồn tại và tránh dùng mật khẩu minh họa trong file dữ liệu thật.
