# 🌐 PixelMage — Frontend (Next.js Monolith)

Dự án Frontend cho hệ sinh thái **PixelMage**, được xây dựng theo kiến trúc **Next.js Monolith** quản lý toàn bộ trải nghiệm từ Khách hàng, Nhân viên (Staff), đến Quản trị viên (Admin) trong một repository duy nhất. Phong cách thiết kế: **Norse Mythology Dark Theme** (Huyền bí Bắc Âu).

---

## 🏗️ Architecture & Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Styling:** [TailwindCSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) (Client) & [TanStack Query v5](https://tanstack.com/query) (Server)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Lint/Format:** [Biome](https://biomejs.dev/)
- **Package Manager:** `pnpm`

### 📂 Route Groups Architecture

- `/(customer)`: Public routes (`/`, `/marketplace`, `/tarot`, `/my-cards`). SEO optimized, focus vào trải nghiệm người dùng, kính mờ (Glassmorphism).
- `/(internal)`: Protected routes (`/admin`, `/staff`). Tối ưu hoá cho hiệu suất quản lý, bảng biểu (Data Table), giới hạn phân quyền.
- `/api`: Next.js Proxy Routes chuyển tiếp yêu cầu tới Backend `localhost:8080`. Không lộ URL BE ra Client.

---

## 🔮 Core Features & Progress

Dựa trên **Phase 1 Requirements (Ver 2)**:

- [x] **Foundation Setup:** Init project, Design System (Deep Space Navy + Celestial Gold), Reusable components.
- [x] **Authentication & Role Gating:** Login với JWT/Cookie, phân quyền truy cập theo Roles qua Next.js Middleware.
- [x] **Tarot Reading (Chế độ Hybrid):**
  - Hỗ trợ EXPLORE mode và YOUR_DECK mode.
  - Session Flow 5 giai đoạn 1 màn hình: Xào bài -> Chọn bài -> Lật (3D CSS) -> Tích hợp AI -> Hoàn tất.
- [ ] **NFC Manufacturing & Scan Flow:** Staff bind thẻ NFC, Khách quét NFC bằng app Mobile -> hiển thị trên Web.
- [ ] **Collection System:** Album thẻ, tiến trình sưu tập, Pack Reservation (STOCKED → RESERVED → SOLD).

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (Khuyên dùng cho Turbopack)

### Installation

```bash
# Cài đặt dependencies
pnpm install
```

### Development

```bash
# Chạy server local (Port 3000)
pnpm dev
```

Server sẽ chạy tại [http://localhost:3000](http://localhost:3000).

---

## 🔌 Backend Integration

Frontend được cấu hình để proxy mọi yêu cầu `/api/*` tới Backend Monolith Spring Boot:

- **Default BE URL:** `http://localhost:8080`
- **Auth Token:** Được lưu trữ bảo mật trong HTTP-Only style cookie `pm_token`.
- **Response Format:** Bọc trong interface `ResponseBase<T>`.

---

## ⚠️ Development Rules

1. **KHÔNG** dùng `npm` hoặc `yarn`. Chỉ dùng `pnpm`.
2. **Linting:** Chạy `npx biome check . --write` trước khi commit. Biome sẽ xử lý CSS lỗi thời và auto-format code.
3. **Commit Convention:** `type(scope): message` (v.i: `feat(fe): integrate tarot draw api`).
4. **Git Branch:** Toàn bộ công việc đẩy lên nhánh `MinhHT`. Tương tác qua PR trên remote.

---

## 🛠️ Maintainers

- **User:** MinhHT
- **AI Agent:** Antigravity (Google DeepMind)
