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

## Triển khai GitHub Pages và Render

Frontend: `https://rabc.it2tranduongan20235256.id.vn`; API: `https://api.rabc.it2tranduongan20235256.id.vn/api/v1`. Trước khi xuất bản, thay dữ liệu mẫu trong seed, đặc biệt mật khẩu mặc định: không đưa các tài khoản có mật khẩu mặc định lên Internet.

1. Đẩy mã nguồn lên nhánh `main` của GitHub. Trong Settings → Pages, chọn source **GitHub Actions** và đặt custom domain `rabc.it2tranduongan20235256.id.vn`. Workflow `.github/workflows/pages.yml` chỉ xuất bản thư mục `frontend/`.
2. Trên Render, tạo Blueprint từ repository để dùng `render.yaml`, cung cấp `MONGODB_URI` trong giao diện khi được hỏi. JWT_SECRET được Render sinh tự động; không commit secrets. Kiểm tra gói Render trước khi tạo. Cũng có thể tạo Web Service thủ công: root directory `backend`, build `npm install`, start `npm start`, khai báo `MONGODB_URI`, `JWT_SECRET`, `ACCESS_TOKEN_TTL=3600`, `CORS_ORIGINS=https://rabc.it2tranduongan20235256.id.vn`.
3. Trong Render → Web Service → Settings → Custom Domains thêm `api.rabc.it2tranduongan20235256.id.vn`. Ghi lại địa chỉ `ten-dich-vu.onrender.com` của chính dịch vụ.
4. Tại DNS Mắt Bão (nếu nameserver đang thực sự dùng Mắt Bão), thêm CNAME host `rabc` trỏ tới `USERNAME.github.io` và CNAME host `api.rabc` trỏ tới `ten-dich-vu.onrender.com`. Thay hai giá trị theo tài khoản/dịch vụ thực tế. Giữ nguyên bản ghi khác; kiểm tra bản ghi trùng trước khi thay đổi.
5. Đợi DNS cập nhật; xác minh tên miền trên Render và GitHub, bật Enforce HTTPS trên GitHub khi khả dụng. Cập nhật quyền truy cập mạng MongoDB Atlas theo môi trường thực tế.
6. Seed database online một lần từ máy đã cài phụ thuộc, dùng `MONGODB_URI` của database online trong môi trường chạy seed. Lệnh seed cập nhật các vai trò hệ thống, không xóa dữ liệu cũ và không đổi mật khẩu user đã tồn tại; kiểm tra đúng database trước khi chạy. Không ghi connection string vào repository hay terminal được chia sẻ.
7. Kiểm tra đăng nhập và Postman với API online. Collection hiện mặc định local; đổi biến `baseUrl` thành `https://api.rabc.it2tranduongan20235256.id.vn/api/v1` khi chạy online.

GitHub Pages và Render cần cấu hình custom domain trên dashboard; DNS hoặc workflow một mình không hoàn tất việc triển khai.
