# 🤝 Hướng Dẫn Đóng Góp Vào Dự Án (Contributing Guide)

Chào bạn!

Cảm ơn bạn đã quan tâm và mong muốn cải thiện **Sài Gòn Xưa & Nay (Saigon Coffee)**! Bất kỳ đóng góp nào, dù là báo lỗi, đề xuất tính năng, chỉnh sửa lỗi chính tả hay cải tiến code đều vô cùng quý giá. 

Để giữ quy trình phát triển chuyên nghiệp và suôn sẻ, vui lòng tuân thủ các bước dưới đây.

---

## 🚀 Các Bước Đóng Góp (Pull Request Process)

### Bước 1: Fork
Đầu tiên, hãy **Fork** dự án này về tài khoản GitHub của bạn để sở hữu bản sao cá nhân:
- Nhấn vào nút `Fork` ở góc trên cùng bên phải màn hình Github repo.

### Bước 2: Clone
Tải phiên bản vừa fork về máy (sử dụng Terminal hoặc Git Bash):
```bash
git clone https://github.com/USERNAME/saigon-coffee.git
cd saigon-coffee
```

### Bước 3: Tạo nhánh (Create Feature Branch)
Tạo nhánh mới cho tính năng/sửa lỗi bạn muốn (Không làm việc trực tiếp trên nhánh `main`):
```bash
git checkout -b feature/TenTinhNangMoi
# Hoặc fix/TenLoiCanSua
```

### Bước 4: Làm việc (Develop & Test)
Cài đặt thư viện sử dụng `npm install`. Sau đó chạy dự án cục bộ bằng `npm run dev`.
Khi bạn viết code:
- Cố gắng giữ phong cách code (code style) của TypeScript & React thống nhất.
- Kiểm tra lỗi linting nếu có: `npm run lint`.
- Đảm bảo tính năng mới không phá vỡ UI responsive hay logic Giỏ hàng và Đa ngôn ngữ.

### Bước 5: Commit (Commit Changes)
Ghi chú rõ ràng những nâng cấp bạn vừa thực hiện. Nên sử dụng cú pháp **Commit Conventional**:
```bash
git commit -m "feat(ui): thêm nút đổi màu giao diện ban đêm"
# Hoặc
git commit -m "fix(cart): sửa lỗi tính sai tổng tiền"
```

### Bước 6: Đẩy nhánh lên (Push to Branch)
Đẩy nhánh lên GitHub:
```bash
git push origin feature/TenTinhNangMoi
```

### Bước 7: Tạo PR (Pull Request)
- Truy cập vào repo gốc: `https://github.com/nguyenthanhtunghutechsg/saigon-coffee`.
- Nhấp chọn **Compare & pull request**.
- Điền mô tả chi tiết:
  - Vấn đề bạn giải quyết là gì?
  - Code của bạn sẽ tác động ra sao?
  - Dán kèm Screenshot (ảnh chụp màn hình) nếu đây là cập nhật liên quan tới UI/Hiệu ứng.

---

## 🛠 Nguyên tắc lập trình (Code of Conduct)
- Viết React components hiện đại (Functional Components, Hooks).
- Sử dụng **TypeScript** chuẩn: hãy tránh dùng `any` và khai báo interface trực quan tại `src/types`.
- Thay đổi style vui lòng thay đổi ở **Tailwind CSS**. Không viết CSS chay (file `.css`) nếu không thật sự cần thiết.

## 🐛 Báo Cáo Lỗi (Bug Reports) / Đề Xuất (Feature Requests)
Nếu bạn không rành code nhưng vẫn muốn giúp sức, hãy mở **[Issues]** trên GitHub và kèm theo:
- Mô tả rõ lỗi (Làm sao tái hiện lỗi?).
- Hệ điều hành, trình duyệt web phiên bản nào bạn đang sử dụng.
- Hình ảnh/Video lỗi.

Cảm ơn bạn đã luôn ủng hộ cà phê Sài Gòn, hãy cùng nhau phát triển nhé! ☕ Dzo!
