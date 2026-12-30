---
title: "Cài đặt"
description: "Những gì bạn thay đổi được, theo từng trang."
---

Mở cài đặt bằng `Ctrl+Alt+S` (`⌘,`). Gõ vào ô tìm để tìm trang theo tên hoặc từ khóa.

![Trang Giao diện của phần cài đặt](../../../assets/screens/vi/settings-appearance.webp)

**Áp dụng** giữ cửa sổ mở, **Đồng ý** đóng cửa sổ, còn **Hủy** bỏ các thay đổi chưa áp dụng. Các trang AI và công tắc chỉ đọc của phiên hiện tại có tác dụng ngay.

Cài đặt được lưu trên máy bạn và thuộc về [dự án](/vi/projects-files/#dự-án) hiện tại. Riêng các trang AI dùng chung cho mọi dự án.

## Giao diện & Hành vi

| Trang | Bạn đổi được |
| --- | --- |
| **Giao diện** | Ngôn ngữ ứng dụng, giao diện màu và chiều cao các dòng |
| **Phông chữ & Cỡ chữ** | Font của trình soạn thảo và lưới, và cỡ chữ chung |
| **Phím tắt** | Các [phím tắt](/vi/shortcuts/). Bấm vào một phím rồi nhấn phím mới |

Ứng dụng có tiếng Anh, Việt, Nhật, Hàn, Trung (giản thể) và Tây Ban Nha.

## Trình soạn thảo

### Chung

- **Số dòng**, **Bản đồ thu nhỏ** và **Tự xuống dòng trong trình soạn SQL** được bật sẵn.
- **Khi chạy mà không chọn đoạn nào** quyết định [phần nào được chạy](/vi/sql-editor/#chạy-sql).
- **Chạy script trong một giao dịch** hoàn tác các câu trước nếu một câu sau bị lỗi, [khi database cho phép](/vi/sql-editor/#chạy-sql).

### Tự động hoàn thành

| Tùy chọn | Tác dụng |
| --- | --- |
| **Tự mở gợi ý** | Hiện gợi ý khi bạn gõ |
| **Tên cột trong INSERT** | Hiện tên cột trước mỗi giá trị |
| **Tự thêm dấu cách khi nhận gợi ý** | Thêm dấu cách sau cột hoặc toán tử bạn nhận |
| **Kiểu chữ của từ khóa**, **Kiểu chữ của tên** | Cách viết các từ được nhận |
| **Chèn bí danh bảng** | Thêm bí danh cho bảng trong `FROM` và `JOIN` |
| **Đảo hai vế của JOIN ON** | Viết bảng được nối trước trong `ON` |
| **Nhận gợi ý khi gõ `.`** | Nhận mục đó rồi liệt kê thành phần bên trong |
| **Bí danh bảng tự đặt** | Bí danh của riêng bạn cho một bảng |
| **Mẫu gõ nhanh** | Từ ngắn mở rộng thành SQL. Xem [Mẫu gõ nhanh](/vi/sql-editor/#mẫu-gõ-nhanh) |

### Định dạng mã SQL

Quyết định cách `Ctrl+Alt+L` (`⌥⌘L`) trình bày script. Phần xem trước bên phải thay đổi theo từng tùy chọn.

![Trang Định dạng mã SQL với phần xem trước](../../../assets/screens/vi/settings-code-style.webp)

Các tùy chọn chia theo tab: **Chung** cho thụt lề, độ dài dòng, dấu phẩy và chữ hoa, rồi mỗi tab cho `SELECT`, `FROM` / `WHERE`, `INSERT`, `UPDATE` / `DELETE` và `CREATE TABLE`.

## Cơ sở dữ liệu

| Trang | Bạn đổi được |
| --- | --- |
| **Trình xem & Sửa bảng** | Số dòng mỗi trang (mặc định 100), tô màu xen kẽ, cách hiện `NULL` và ngày giờ, và đường nối của [sơ đồ ER](/vi/explorer/#sơ-đồ-er) |
| **An toàn & Bảo vệ** | Kết nối Production có chỉ đọc hay không, và chỉ đọc cho phiên hiện tại |
| **Plugin Cơ sở dữ liệu** | [Driver và giao diện màu](/vi/drivers-themes/) |

## Công cụ

| Trang | Bạn đổi được |
| --- | --- |
| **Trợ lý AI** | [Chat](/vi/ai-chat/) và gợi ý khi gõ |
| **Ứng dụng AI (MCP)** | Những database mà [ứng dụng AI khác](/vi/ai-apps/) được đọc |
| **Quyền riêng tư** | Việc kiểm tra bản mới, và xóa mọi dữ liệu trên máy |

**Khôi phục mặc định** đưa các tùy chọn về như lúc mới cài, trừ các trang AI. Chưa có gì thay đổi cho tới khi bạn áp dụng. **Xóa sạch dữ liệu (Reset)** ở trang **Quyền riêng tư** thì khác: nút này còn [xóa kết nối và console của bạn](/vi/installation/#xóa-dữ-liệu-của-bạn).
