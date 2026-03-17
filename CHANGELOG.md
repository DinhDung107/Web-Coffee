# 📝 Lịch Sử Phiên Bản (Changelog)

Toàn bộ các thay đổi đáng kể về dự án **Sài Gòn Xưa & Nay (Saigon Coffee)** sẽ được ghi chép và mô tả tại tài liệu này.

Lịch sử phát triển tuân thủ theo nguyên tắc [Xây dựng phần mềm theo Semantic Versioning (SemVer)](https://semver.org/lang/vi/).

---

## [Unreleased]
*Chúng tôi đang phát triển các tính năng sau trong tương lai:*
- Thêm Back-End thực sự (MongoDB/PostgreSQL) cho chức năng đặt hàng.
- Kết nối thanh toán (VNPay / MoMo) để khách thanh toán hoá đơn cà phê online liền tay.
- Tối ưu hóa SEO bằng cách thêm Meta-Tags cho mỗi khu vực trang.

---

## [1.0.0] - 2026-03-17

### 🎉 Added (Tính Năng Mới)
- Phiên bản phát hành đầu tiên mang đậm phong cách Cà Phê Vợt Sài Gòn.
- **Tính năng Đa Ngôn Ngữ (i18n):** Chuyển đổi giữa (VI) Tiếng Việt và (EN) Tiếng Anh, tự động lưu sở thích người dùng vào Local Storage.
- **Giỏ Hàng (Cart System):** Hệ thống giỏ hàng sử dụng React Context, giúp khách hàng chọn thức uống (như Cà phê đá, Bạc xỉu, Trà đá) và theo dõi thông tin thanh toán realtime.
- **Đặt Hàng Chân Thực & Component Checkout Mới:** Thiết kế lại phần Thanh toán với UI bo góc, tính năng chọn phân vùng phí ship linh hoạt và Render các luồng hướng dẫn thanh toán (COD, Ngân hàng, MoMo).
- **Giao Diện Responsive & Đẹp Mắt:** Cấu trúc bằng Next.js 14, UI Styling sử dụng Tailwind CSS, hỗ trợ UX mượt mà thông qua animation từ Framer Motion.
- **Hiệu Ứng Âm Thanh Sài Gòn:** Mở thanh công cụ ở cuối website để trải nghiệm tính năng "Tạp dề Sài Gòn", nghe âm thanh đường phố, tạo cảm giác thư giãn gần gũi.
- **Hero & Landing Section:** Áp dụng hiệu ứng Header trong suốt tích hợp parallax hình ảnh chân thức. Nút bấm "Hôm nay uống gì?" sẽ random đồ uống cho người mua.
- **Đánh Giá & Nhận Xét:** Component dạng "Bức Ảnh Polaroid" phong cách Vintage.
- Tình trạng: Cập nhật hình ảnh Instagram chân thực và sửa lỗi link hỏng từ Unsplash để website trông luôn lộng lẫy và hoàn thiện.

### 🐛 Fixed (Sửa Lỗi)
- Sửa lỗi hình ảnh phần Instagram Feed tải không đúng (Sự kiện update link Unsplash mới thay vì link đã chết).
- Cải tiến hiệu ứng chữ màu Header để tạo độ tương phản giữa giao diện trong suốt và nền khi cuộn trang (Header transparency overlay effect).

---

## Định dạng từ khoá quy ước chung:
- `Added`: Cho các tính năng mới toanh.
- `Changed`: Khi đổi cách thức hoạt động của một tính năng hiện có.
- `Deprecated`: Dành cho các tính năng không hoạt động và sẽ bị loại bỏ sớm.
- `Removed`: Những gì hiện đã bị xóa.
- `Fixed`: Dùng khi sửa lỗi.
- `Security`: Trong trường hợp nâng cấp liên quan đến bảo mật (XSS, Authorization).
