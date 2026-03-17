# 🏗️ Kiến trúc & Thiết kế hệ thống (Architecture & System Design)

Tài liệu này mô tả chi tiết về cấu trúc kỹ thuật của dự án **Sài Gòn Xưa & Nay (Saigon Coffee)**, giúp các nhà phát triển nhanh chóng nắm bắt hệ thống.

## 1. Tổng quan kiến trúc (High-Level Architecture)
Ứng dụng được xây dựng theo mô hình **Client-Side Rendering (CSR) kết hợp Server-Side Rendering (SSR)** tuỳ ngữ cảnh, tận dụng tối đa sức mạnh của **Next.js App Router (Next 14+)**.

**Luồng dữ liệu chính:**
- **Client (Trình duyệt):** Gửi yêu cầu qua HTTP/HTTPS.
- **Frontend (Next.js):** Xử lý UI, Routing và State Management. Render các Server Components cho nội dung tĩnh (Thực đơn, Tin tức), và Client Components cho các khu vực tương tác (Giỏ hàng, Form đặt hàng, Chuyển đổi ngôn ngữ).
- **Trạng thái lưu trữ:** Giỏ hàng & Ngôn ngữ được quản lý thông qua **React Context API** và đồng bộ hoá với **Local Storage** để duy trì trạng thái khi người dùng tải lại trang.

## 2. Mô hình State Management (Context API)
Dự án sử dụng React Context thay vì Redux để giữ mọi thứ nhẹ nhàng:
- **`CartContext`**: Quản lý giỏ hàng (thêm, xoá, sửa số lượng món), tính toán tổng tiền.
- **`LanguageContext`**: Quản lý ngôn ngữ hiển thị (VI/EN), cung cấp các hàm dịch (`t()`) tới toàn bộ các component con.

## 3. Cấu trúc thư mục chi tiết (Directory Structure)
Mô hình tổ chức thư mục theo tiêu chuẩn Next.js App Router:

```text
src/
├── app/
│   ├── api/            # API Routes (Backend logic, gửi email, tích hợp bên thứ 3)
│   ├── layout.tsx      # Root Layout bao bọc toàn bộ ứng dụng (chứa các Context Providers)
│   └── page.tsx        # Trang chủ (Homepage)
├── components/
│   ├── common/         # Button, Input, Modal, v.v.
│   ├── layout/         # Header, Footer, Hero, Navigation
│   └── specific/       # MenuList, Checkout, OrderForm, Testimonials, AmbientSound
├── context/
│   ├── CartContext.tsx # Logic Giỏ hàng
│   ├── LangContext.tsx # Logic Đa ngôn ngữ
│   └── index.ts        # Xuất các Context để dễ dàng import
├── lib/
│   ├── constants.ts    # Biến số cố định, URLs quan trọng
│   ├── i18n/           # Chứa các file JSON chứa từ vựng (vi.json, en.json)
│   └── utils.ts        # Các hàm tiện ích (Format tiền, xử lý chuỗi)
└── types/
    ├── index.ts        # Định nghĩa các interface/type TypeScript chung (Product, CartItem, User)
```

## 4. Giao diện và Thiết kế (UI/UX)
- **Tailwind CSS:** Quản lý toàn bộ styling thông qua utility classes. Cấu hình màu sắc, phông chữ tuỳ chỉnh tại `tailwind.config.ts`.
- **Framer Motion:** Đóng nhiệm vụ tạo các vi hiệu ứng (micro-interactions) như hình ảnh hiện ra dần, các phần tử nổi lên khi cuộn trang, giúp giao diện sống động nhưng không làm giảm hiệu suất.
- **Responsive Design:** Thiết kế Mobile-First, sử dụng các breakpoint của Tailwind (`sm:`, `md:`, `lg:`) để đảm bảo trải nghiệm hoàn hảo trên mọi thiết bị.

## 5. Xác thực (Authentication)
Dự án sử dụng **NextAuth.js** cho tính năng đăng nhập bảo mật (ví dụ: đăng nhập của Admin quản lý quán cà phê). 
- Các thông tin nhạy cảm (Secret, URL) được bảo mật qua biến môi trường `.env`.

## 6. Định hướng phát triển tương lai
- Thêm Backend Database (PostgreSQL/MongoDB) thay vì mock data để quản lý thực đơn thực tế.
- Tích hợp cổng thanh toán trực tuyến (VNPay, MoMo).
- Xây dựng trang Admin Dashboard để quản lý đơn hàng.
