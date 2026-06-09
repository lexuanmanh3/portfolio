# Portfolio Mạnh — Website Portfolio Chuyên viên SEO

Website portfolio động với Admin Panel thân thiện cho người không biết code.

---

## Tài khoản mặc định

| Mục | Giá trị |
|-----|---------|
| URL Admin | `http://localhost:3000/admin` |
| Username | `admin` |
| Password | `Portfolio@2024` |

> **Quan trọng:** Đổi mật khẩu ngay sau lần đăng nhập đầu tiên! (Admin → Đổi mật khẩu)

---

## Cài đặt & Chạy web (5 bước đơn giản)

### Bước 1: Cài Node.js
Tải và cài Node.js từ: **https://nodejs.org** (chọn phiên bản LTS)

### Bước 2: Mở Terminal trong thư mục dự án
- Windows: Click phải vào thư mục `Portfolio` → "Open in Terminal"
- Hoặc mở Command Prompt, gõ: `cd C:\laragon\www\Portfolio`

### Bước 3: Cài các thư viện cần thiết
```bash
npm install
```
*(Chờ khoảng 1-2 phút, chỉ cần làm 1 lần)*

### Bước 4: Chạy website
```bash
npm start
```

### Bước 5: Mở trình duyệt
- **Portfolio:** http://localhost:3000
- **Admin:** http://localhost:3000/admin

---

## Hướng dẫn sử dụng Admin Panel

### Đăng nhập
1. Vào http://localhost:3000/admin
2. Nhập `admin` / `Portfolio@2024`
3. Nhấn "Đăng nhập"

---

### Thay đổi thông tin trang chủ (Hero)
1. Admin → **Trang chủ (Hero)**
2. Sửa: Tên, chức danh, câu định vị, avatar emoji
3. Sửa 3 badge nổi (ví dụ: "+312% / Organic Traffic")
4. Nhấn **"Lưu thay đổi"**
5. Vào http://localhost:3000 — nội dung đã cập nhật ngay!

---

### Thêm/sửa Case Study
1. Admin → **Case Study**
2. Nhấn **"+ Thêm case study"**
3. Điền form:
   - **Ngành:** chọn từ danh sách
   - **Tên dự án, Domain**
   - **Vấn đề:** mô tả tình huống ban đầu
   - **Giải pháp:** bạn đã làm gì
   - **Biểu đồ Before/After:** nhập giá trị và % thanh bar
   - **3 chỉ số kết quả:** ví dụ "+321%" / "Organic Traffic"
   - Tick **"Hiển thị trên portfolio"**
4. Nhấn **"Lưu Case Study"**

---

### Thêm/sửa Dịch vụ
1. Admin → **Dịch vụ** → **+ Thêm dịch vụ**
2. Điền tên, giá, mô tả, danh sách tính năng (mỗi dòng 1 tính năng)
3. Tick **"Đánh dấu nổi bật"** nếu muốn gói đó được highlight

---

### Sửa Số liệu thống kê (counter)
1. Admin → **Số liệu thống kê**
2. Nhấn ✏️ để sửa từng ô
3. **Số:** con số đếm đến (ví dụ: 45)
4. **Hậu tố:** ký tự sau số (ví dụ: + hoặc %)
5. **Nhãn:** tên hiển thị bên dưới (ví dụ: Dự án SEO)

---

### Đổi màu accent (màu chủ đạo)
1. Admin → **Giao diện & Màu sắc**
2. Click vào ô màu để chọn màu mới cho Light Mode và Dark Mode
3. Hoặc nhập mã HEX (ví dụ: `#7c3aed` cho tím)
4. Nhấn **"Lưu cài đặt giao diện"**
5. Tất cả nút, highlight, icon trên portfolio đều đổi màu ngay!

---

### Đổi mật khẩu
1. Admin → **Đổi mật khẩu**
2. Nhập mật khẩu hiện tại, mật khẩu mới (tối thiểu 8 ký tự)
3. Nhấn **"Đổi mật khẩu"**

---

## Cấu trúc thư mục

```
Portfolio/
├── server.js              ← Entry point, khởi động server
├── package.json           ← Dependencies
├── server/
│   ├── db/
│   │   ├── database.js    ← Khởi tạo SQLite & schema
│   │   ├── seed.js        ← Dữ liệu mẫu tiếng Việt
│   │   └── portfolio.db   ← File database (tự tạo khi chạy)
│   ├── middleware/
│   │   └── auth.js        ← JWT authentication
│   └── routes/
│       ├── api.js         ← Public API (GET, không cần login)
│       └── admin.js       ← Admin API (CRUD, cần login)
├── public/                ← Trang portfolio người xem
│   ├── index.html
│   ├── css/style.css      ← CSS Variables Light/Dark
│   └── js/main.js         ← Fetch API + render + animations
├── admin/                 ← Trang quản trị
│   ├── index.html         ← Trang đăng nhập
│   ├── dashboard.html     ← Admin panel chính
│   ├── css/admin.css
│   └── js/admin.js        ← Toàn bộ logic CRUD
└── uploads/               ← Ảnh upload từ admin
```

---

## Tùy chỉnh nâng cao

### Đổi màu accent mặc định trong code
Sửa trong `public/css/style.css`, phần `:root`:
```css
--accent:         #16a34a;   /* Màu chính light mode */
--accent-light:   #22c55e;   /* Hover light mode */
```

### Đổi port
Tạo file `.env` trong thư mục gốc:
```
PORT=8080
```

### Deploy lên hosting
1. Upload toàn bộ thư mục (trừ `node_modules/`)
2. Chạy `npm install` trên server
3. Chạy `npm start` hoặc dùng PM2: `pm2 start server.js --name portfolio`

---

## Troubleshooting

**Lỗi "Cannot find module 'better-sqlite3'"**
→ Chạy lại `npm install`

**Trang trắng khi vào /admin/dashboard**
→ Token hết hạn, đăng nhập lại tại /admin

**Dữ liệu không load**
→ Kiểm tra terminal xem có lỗi không. Đảm bảo server đang chạy (`npm start`)
