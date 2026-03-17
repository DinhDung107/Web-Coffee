<div align="center">
  <img src="https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</div>

<h1 align="center">☕ Sài Gòn Xưa & Nay (Saigon Coffee)</h1>

Dự án website **"Sài Gòn Xưa & Nay"** là một trang web thương mại điện tử / landing page mang đậm phong cách văn hóa cà phê vợt và nhịp sống hẻm nhỏ đặc trưng của Sài Gòn. Hệ thống cho phép người dùng xem thực đơn, thêm vào giỏ hàng, đặt món nhanh chóng, đồng thời hỗ trợ đa ngôn ngữ (Tiếng Việt & Tiếng Anh) để lan tỏa văn hóa địa phương đến du khách quốc tế.

## 🚀 Các tính năng chính

- 🌍 **Đa ngôn ngữ (i18n):** Chuyển đổi mượt mà giữa Tiếng Việt (VI) và Tiếng Anh (EN) thông qua Context API (lưu trữ tuỳ chọn vào Local Storage).
- 🛒 **Giỏ hàng thông minh:** Thêm, xem và quản lý các món ăn/thức uống ngay trên giao diện trực quan.
- 📦 **Thanh toán & Phí Ship (Checkout):** Module thanh toán mới hỗ trợ tính phí ship linh hoạt theo khu vực (Nội/Ngoại thành, Vùng xa) và hiển thị trực quan 3 phương thức thanh toán (Tiền mặt, Ngân hàng, MoMo).
- 👤 **Xác thực người dùng:** Hỗ trợ đăng nhập, đăng xuất và quản lý phiên người dùng sử dụng NextAuth.
- ✨ **Giao diện & Hiệu ứng:** Thiết kế Responsive UI/UX hiện đại nhưng vẫn mang hơi hướng hoài cổ, kết hợp hoàn hảo cùng các hiệu ứng animation mượt mà từ Framer Motion.
- 🎲 **Gợi ý món ngẫu nhiên:** Nút "Hôm nay uống gì?" trên màn hình Hero giúp khách hàng chốt đơn nhanh nếu đang phân vân không biết uống gì.
- 🎧 **Âm thanh môi trường (Ambient Sound):** Tích hợp nút bật/tắt âm thanh tiếng ồn đường phố Sài Gòn, mang lại trải nghiệm sống động chân thực nhất cho người xem.
- 💬 **Đánh giá khách hàng (Testimonials):** Giao diện review được thiết kế theo phong cách ảnh Polaroid hoài cổ, tạo cảm giác gần gũi và mộc mạc.

## 📂 Cấu trúc thư mục

```text
saigon-coffee/
├── public/                 # Chứa hình ảnh tĩnh, mockup, icons
├── src/
│   ├── app/                # Next.js App Router (layout, page.tsx, API routes)
│   ├── components/         # Các UI components tái sử dụng (Header, Hero, Menu, OrderForm, Footer)
│   ├── context/            # React Contexts quản lý state (CartContext, LanguageContext, Providers)
│   ├── lib/                # Thư viện tiện ích, dictionaries đa ngôn ngữ (translations.ts)
│   └── types/              # Định nghĩa các Custom Type trong TypeScript
├── tailwind.config.ts      # Cấu hình tuỳ chỉnh giao diện màu sắc của TailwindCSS
└── package.json            # Quản lý dependencies của dự án
```

## 🛠 Hướng dẫn cài đặt

**Yêu cầu hệ thống (Prerequisites):**
- [Node.js](https://nodejs.org/) (ưu tiên phiên bản 18.x trở lên)
- Một trong số các package manager: `npm`, `yarn`, `pnpm` hoặc `bun`

**Các bước chạy dự án local:**

1. **Clone repo:**
```bash
git clone https://github.com/nguyenthanhtunghutechsg/saigon-coffee.git
cd saigon-coffee
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Cấu hình môi trường (.env):**
Đổi tên hoặc tạo file `.env.local` ở thư mục gốc và cung cấp các biến môi trường cần thiết để chạy backend authentication (Ví dụ).
```env
NEXTAUTH_SECRET=your_secret_key_here
NEXTAUTH_URL=http://localhost:3000
```

4. **Khởi chạy Development Server:**
```bash
npm run dev
```

## 💻 Cách sử dụng

- Mở trình duyệt và tiến vào địa chỉ `http://localhost:3000`.
- Trên **Header**, bạn có thể trải nghiệm click điều hướng qua lại các mục: **Trang Chủ**, **Tin Tức**, **Thực Đơn**, **Đặt Hàng**, **Liên Hệ**.
- Sử dụng nút Switcher **"VI | EN"** trên Header để xem ứng dụng tự động dịch thuật thời gian thực mà không cần reload trang.
- Bấm thả ga nút **"Thêm vào giỏ"** ở Menu, sau đó cuộn xuống khu vực **Form Đặt Hàng** để xem danh sách món đã chọn và mô phỏng quá trình chốt đơn thành công.

## 🧩 Công nghệ sử dụng

- **Frontend Framework:** [Next.js](https://nextjs.org/) (App Router)
- **UI Library:** [React](https://reactjs.org/)
- **Khung giao diện (CSS):** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** Context API
- **Hiệu ứng/Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Xác thực (Authentication):** [NextAuth.js](https://next-auth.js.org/)
- **Ngôn ngữ lập trình:** TypeScript

## 🤝 Đóng góp (Contributing)

Bất kỳ cải tiến nào giúp lan tỏa văn hóa hẻm nhỏ Sài Gòn đều luôn được đánh giá cao! Nếu bạn muốn đóng góp mã nguồn:

1. Fork dự án này.
2. Tạo nhánh chức năng mới (`git checkout -b feature/PhienBanMoi`).
3. Commit logic code tuyệt vời của bạn (`git commit -m 'Thêm chức năng PhienBanMoi tuyệt vời'`).
4. Push nhánh thay đổi đó lên kho lưu trữ (`git push origin feature/PhienBanMoi`).
5. Tạo cho mình một Pull Request (PR) để anh em cùng review.

## 📄 Bản quyền (License)

Dự án này được chia sẻ hoàn toàn mở theo giấy phép **MIT License**. Xin vui lòng xem tài liệu `LICENSE` đính kèm nếu có để hiểu rõ quyền hạn sử dụng.

---
*Cà Phê Sài Gòn Xưa & Nay - Thiết kế bởi Đình Dũng.*
