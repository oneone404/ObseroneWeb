# ObserOne Security Ecosystem - Web Console

## Project Overview
ObserOne is a next-generation **Endpoint Detection and Response (EDR)** system built with a Hybrid AI architecture. This repository contains the Web Console, a high-performance dashboard for security operators to manage agents and respond to incidents online.

## Tech Stack
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Design Logic**: Glassmorphism with Hybrid Dark/Light themes.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure
- `src/app`: Application routes and pages.
- `src/components`: Reusable UI components.
- `legacy/`: Original prototype files (HTML/CSS/JS) for reference.

---
*Developed by Antigravity AI Assistant.*

### Note on Project Restructuring
The project has been migrated to **Next.js 15** for better scalability and performance. Legacy files are preserved in the `legacy/` directory. The new architecture follows a modular component-based approach:
- `src/components/ui`: Atomic UI elements.
- `src/components/landing`: Sections for the homepage.
- `src/components/layout`: Global layout components.
- `src/components/shared`: Cross-page effects.

---
### **Cập nhật ngày 10/02/2026**
- **Nâng cấp Tailwind CSS v4**: Đã chuyển đổi dự án sang sử dụng Tailwind CSS v4 để hỗ trợ các tính năng hiện đại nhất.
- **Sửa lỗi bảo mật**: Nâng cấp `Next.js` lên phiên bản `15.1.7` (hoặc mới nhất) để giải quyết các lỗ hổng bảo mật đã biết.
- **Sửa lỗi Build**: Cài đặt các thư viện thiếu (`clsx`, `tailwind-merge`, `babel-plugin-react-compiler`) và cấu hình lại `next.config.ts`.
- **Di chuyển Legacy Code**:
    - Đã tái cấu trúc toàn bộ `index.html`, `script.js` sang React Components.
    - **Nâng cấp Terminal Analyzer**: Đồng bộ hóa dữ liệu và nhịp điệu gõ phím giống 100% bản legacy.
    - **NPC Terminal**: Thêm hiệu ứng gõ chữ (typing effect), sequence boot và dialogues tương tác bằng phím Space/Enter.
    - Hợp nhất `login.html` và `register.html` vào hệ thống route của Next.js.
- **Trạng thái**: Dự án đã build thành công và hoàn thiện các tính năng cốt lõi.

### **Cập nhật UI: Obsidian & Pearl (Spatial Tech)**
- **Dynamic Mesh Background**: Hệ thống nền động với hạt nhiễu (Grain) siêu mịn, tạo chiều sâu cho cả hai chế độ Light và Dark.
- **3D Glassmorphism**: Tinh chỉnh lớp kính với hiệu ứng phản chiếu ánh sáng (Shine) và viền biến thiên theo chiều ánh sáng.
- **Scanline Animation**: Thêm lớp quét dòng kỹ thuật số tinh tế trên toàn bộ giao diện.
- **Spatial AI Core**: Tái cấu trúc trung tâm AI với các vòng quỹ đạo động và hiệu ứng phát sáng mờ ảo.


### **Cập nhật Backend & Dashboard (09/04/2026)**
- **Hệ thống Auth (Server Actions)**:
    - Triển khai `signUp` và `signIn` sử dụng Next.js Server Actions.
    - Tích hợp **Prisma** và **bcryptjs** để quản lý và bảo mật thông tin người dùng.
    - Mô phỏng hệ thống Session bằng HTTP-only Cookies.
- **Trang Dashboard mô phỏng**:
    - Tạo trang `/dashboard` chỉ dành cho người dùng đã đăng nhập.
    - Giao diện phong cách **Brutalist / Security Terminal** với các chỉ số giả lập (Neural Load, Active Agents, Threat Level).
    - Hệ thống Log sự kiện (Kernel Log) và biểu đồ phân tích đe dọa (Heuristic Analytics) thời gian thực.
- **Tính năng bảo vệ Route**: Tự động chuyển hướng về `/signin` nếu người dùng chưa xác thực khi truy cập Dashboard.

### **Cập nhật & Phát hành (15/04/2026)**
- **Dọn dẹp mã nguồn**: 
    - Sửa toàn bộ lỗi Lint (loại bỏ các biến và import không sử dụng) để đảm bảo dự án có thể build thành công 100%.
    - Tối ưu hóa các hình ảnh trong `TeamSection` bằng component `Image` của Next.js.
- **Cấu hình Git**:
    - Thiết lập `.gitignore` đồng bộ, loại bỏ các tệp không cần thiết và tệp nén dung lượng lớn (`Web.zip`).
- **Phát hành GitHub**: Đẩy mã nguồn chính thức lên kho lưu trữ [ObseroneWeb](https://github.com/oneone404/ObseroneWeb).

