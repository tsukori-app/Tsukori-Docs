---
title: "Ứng dụng AI (MCP)"
description: "Cho ứng dụng AI trên máy đọc các database bạn chọn."
---

Các ứng dụng AI hỗ trợ MCP, ví dụ Claude Code và Codex, có thể đọc database của bạn qua Tsukori. Tính năng này mặc định tắt và dùng được với kết nối PostgreSQL, MySQL và SQLite.

## Kết nối ứng dụng

![Trang Ứng dụng AI với các công cụ và database được phép](../../../assets/screens/vi/settings-mcp.webp)

1. Mở **Cài đặt → Ứng dụng AI (MCP)**, bật quyền truy cập, rồi chọn các database mà ứng dụng AI được đọc.
2. Dùng nút dành cho Claude Code hoặc Codex. Với ứng dụng khác, chọn **Sao chép cấu hình MCP** và dán vào phần cài đặt MCP của ứng dụng đó.
3. Mở phiên mới trong ứng dụng AI, và để Tsukori mở trong lúc dùng.

## Ứng dụng làm được gì

Bạn có thể tắt từng công cụ trong **Công cụ được phép**.

| Công cụ | Việc làm |
| --- | --- |
| `list_connections` | Liệt kê các kết nối bạn chia sẻ |
| `list_schemas` | Liệt kê các schema của kết nối được chia sẻ, kể cả schema đang ẩn trong trình duyệt database |
| `describe_schema` | Liệt kê bảng và cột, hoặc chi tiết một bảng |
| `get_object_source` | Đọc định nghĩa của một đối tượng |
| `explain_query` | Ước tính một câu `SELECT` mà không chạy |
| `run_query` | Chạy một câu `SELECT` và trả về tối đa 200 dòng |
| `list_recent_queries` | Trả về tối đa mười truy vấn mới của kết nối được chia sẻ. Chúng có thể chứa dữ liệu nhạy cảm, nên công cụ này tắt cho tới khi bạn bật |

## Sự cho phép của bạn

Mỗi truy vấn đều chờ bạn: từ chối, cho phép một lần, hoặc cho phép với database đó cho tới khi đóng Tsukori. Ứng dụng chỉ được đọc và không bao giờ thấy mật khẩu. Kết quả được gửi tới dịch vụ AI phía sau ứng dụng.
