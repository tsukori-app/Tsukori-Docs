---
title: "Phiên và dịch vụ trên máy"
description: "Xem những gì đang chạy, truy vấn nhiều database cùng lúc và tìm server trên máy."
---

## Phiên ứng dụng

![Danh sách phiên với một kết nối đang mở và ba console](../../../assets/screens/vi/app-sessions.webp)

Nút **Phiên ứng dụng** ở đầu bên trái thanh trạng thái liệt kê các kết nối đang mở kèm trạng thái từng tab. Tại đây bạn có thể dừng truy vấn, commit hoặc rollback giao dịch đang mở, hoặc ngắt kết nối.

## Truy vấn nhiều kết nối cùng lúc

**Nhiều nguồn** trong cùng khung chạy một câu `SELECT` chỉ đọc trên 2 đến 12 kết nối. Tính năng này dùng được với PostgreSQL, MySQL, SQLite và DuckDB, và cần driver DuckDB. Nguồn SQLite và DuckDB phải là file database có sẵn, không qua SSH tunnel. Nguồn PostgreSQL và MySQL không dùng được file chứng chỉ, socket cục bộ, named pipe, hoặc SSH cùng Verify Full, và PostgreSQL phải đăng nhập bằng mật khẩu, không dùng file mật khẩu. DuckDB có thể phải tải thêm extension; Tsukori hỏi bạn cho phép trong lần chạy đó.

## Database trên máy

**Tìm dịch vụ cục bộ** tìm container Docker và pod Kubernetes có database, bằng các công cụ dòng lệnh trên máy bạn. Bạn có thể khởi động hoặc dừng container, đọc log, chuyển tiếp cổng của pod và tạo kết nối chỉ đọc.

## Gỡ lỗi procedure Oracle

Với plugin Oracle thử nghiệm, khung này gỡ lỗi được procedure: tải procedure, biên dịch để gỡ lỗi, rồi chạy từng bước và xem biến. Đó phải là procedure độc lập, không có tham số, nằm trong schema của bạn. Bạn cần Oracle Instant Client và kết nối không ở chế độ chỉ đọc.

:::caution
Gỡ lỗi sẽ chạy procedure trên server. Việc này có thể thay đổi dữ liệu hoặc giữ khóa.
:::
