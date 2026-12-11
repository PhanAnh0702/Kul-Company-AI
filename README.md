<div align="center">

# Kul Company AI — Virtual Architecture & Design-Build Studio

**Hệ thống Văn Phòng Ảo 3D Phong Cách Kiến Trúc Tối Giản & Điều Hành 18 Nhân Sự AI Từ Xa**  
*Công ty CP Thương mại và Xây dựng Bạch Đằng Hải Phòng (BĐHP) · Design & Build*

[![Live Studio](https://img.shields.io/badge/LIVE_STUDIO-Mở_Văn_Phòng_AI-0F172A?style=for-the-badge&logo=githubpages&logoColor=white)](https://phananh0702.github.io/Kul-Company-AI/)
[![AI Team](https://img.shields.io/badge/NHÂN_SỰ_AI-18_Vị_Trí_Chuyên_Trách-2563EB?style=for-the-badge)](#cơ-cấu-7-khối-phòng-ban)
[![Stage Gate](https://img.shields.io/badge/STAGE--GATE-Kobe_5_Bước_·_2_Cổng-B45309?style=for-the-badge)](#tính-năng-nổi-bật)
[![Sync](https://img.shields.io/badge/ĐỒNG_BỘ-2_Chiều_GitHub_API-059669?style=for-the-badge)](#đồng-bộ-dữ-liệu--điều-khiển-từ-xa)

<br />

<a href="https://phananh0702.github.io/Kul-Company-AI/">
  <img src="./office-diorama.jpg" alt="Kul Company AI — Luxury Minimalist Architectural Studio 3D" width="92%" style="border-radius:16px;" />
</a>

<br />

**[🌐 Truy cập Văn Phòng Trực Tuyến](https://phananh0702.github.io/Kul-Company-AI/)** · **[📁 Dữ Liệu Đồng Bộ (`office-data.json`)](./office-data.json)**

</div>

---

## Tính năng nổi bật

| Trải nghiệm & Điều hành | Mô tả |
| :--- | :--- |
| **🏛️ Không gian 3D Light Minimalist** | Mô hình cắt lớp studio kiến trúc kính – gỗ sồi sáng – trắng tinh tế, kéo thả pan/zoom mượt mà trên cả **Desktop & Điện thoại**. |
| **🧑‍🎨 18 Nhân sự Chibi Hoạt hình** | Mỗi vị trí có đồng phục chuyên môn riêng (mũ bảo hộ công trường, tai nghe Kobe, kính kiến trúc sư), chớp mắt & chuyển động trực quan theo trạng thái công việc. |
| **🚶 Chế độ Walk-in & War Room** | Camera tự động tham quan từng phòng ban (`Walk in`), triệu tập 8 trưởng bộ phận vào **Phòng Họp Kính** (`Họp`) và mô phỏng luồng **6 Giai đoạn** / **Kobe 5 Bước**. |
| **☁️ Đồng bộ Dữ liệu Thật 2 Chiều** | Tự động quét thư mục dự án thật trên máy tính (`kobe_projects`, `du_an_xay_dung`) cập nhật số hồ sơ, trạng thái **Cổng 1 / Cổng 2 (`APPROVED`)** mỗi 5 phút và nhận lệnh giao việc gửi từ điện thoại. |

---

## Cơ cấu 7 Khối Phòng Ban (18 Nhân Sự AI)

| Khu vực trên Studio 3D | Thành phần nhân sự | Giai đoạn |
| :--- | :--- | :--- |
| **01 · Executive & Kobe Hub** | Giám đốc Dự án (PM) · Trợ lý Kobe | Toàn trình (GĐ 1–6) |
| **02 · Reception & Pháp Lý** | Kinh doanh & Tư vấn · Khảo sát Hiện trạng & GPXD | GĐ 1 |
| **03 · Design Studio & Cổng 1** | KTS Ý tưởng · Triển khai BV · Kết cấu & MEP · KTS Nội thất · **TP Thiết kế (Gate 1)** | GĐ 2 |
| **04 · Nội Nghiệp & Dự Toán (Cổng 2)** | KS Nội nghiệp (BOQ) · **TP Nội nghiệp (Gate 2)** · Dự toán & Báo giá 3 Phân khúc | GĐ 2–3 |
| **05 · Pháp Chế & Cung Ứng** | Chuyên viên Hợp đồng & VO · Trưởng phòng Vật tư NCC | GĐ 3–4 |
| **06 · Ban Chỉ Huy Công Trường** | Chỉ huy trưởng · Giám sát QA/QC · An toàn Lao động HSE | GĐ 4–5 |
| **07 · Coffee Lounge & Hậu Mãi** | Quyết toán, Hoàn công & Bảo hành | GĐ 6 |

---

## Đồng bộ dữ liệu & Điều khiển từ xa

```text
  [Điện thoại / Trình duyệt]                    [GitHub Repository]                    [Máy tính Văn phòng AI]
   Mở Kul-Company-AI Web   ── ☁️ Gửi từ xa ──►   office-data.json   ◄── Sync 5 phút ──  sync_office_data.ps1
   Bấm 🔄 Đồng bộ          ◄── Kéo hồ sơ ────   (PhanAnh0702/...)   ─── Kéo lệnh ────►  REMOTE_INBOX.md
```

- **Xem tiến độ & hồ sơ thật từ xa:** Mở trực tiếp https://phananh0702.github.io/Kul-Company-AI/ trên máy tính hoặc điện thoại, bấm **🔄 Đồng bộ** để kéo dữ liệu mới nhất.
- **Giao việc từ xa 2 chiều:** Mở **Điều Hành → Từ xa**, gắn GitHub Fine-Grained Token (quyền `Contents: Read & Write` cho riêng kho này) rồi bấm **🔐 Lưu & Test**.
- **Tự động cập nhật từ máy tính:** Lịch Windows (`KulCompanyAI_Sync5Min`) tự động quét hồ sơ mới và đồng bộ 2 chiều với GitHub mỗi 5 phút (không cần cài Git).

---

<div align="center">
  <sub>© Kul Company AI — Thiết kế & Thi công Xây dựng Dân dụng (BĐHP) · Built with Light Minimalist Spatial UI</sub>
</div>
