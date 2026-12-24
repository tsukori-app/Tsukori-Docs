---
title: "Kết nối"
description: "Kết nối trực tiếp tới database hoặc qua SSH tunnel."
---

Mở hộp thoại kết nối bằng `Ctrl+Shift+D` (`⌘⇧D` trên macOS). Điền các trường, hoặc bắt đầu từ một URL kết nối.

## URL kết nối

| Database | Scheme |
| --- | --- |
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` (TLS) |
| Redis, Valkey | `redis://`, `valkey://`, `rediss://` và `valkeys://` (TLS) |
| MongoDB | `mongodb://`, `mongodb+srv://` (TLS) |

## Môi trường

Gắn nhãn **Local**, **Staging** hoặc **Production** cho từng kết nối. Kết nối Production mặc định chỉ đọc, nên sửa nhầm cũng không ảnh hưởng tới dữ liệu thật.

## TLS

| Chế độ | Cách hoạt động |
| --- | --- |
| Disable | Không dùng TLS |
| Prefer | Dùng TLS nếu server hỗ trợ (mặc định) |
| Require | Từ chối kết nối nếu không có TLS |
| VerifyFull | Bắt buộc TLS, kiểm tra chứng chỉ và tên host của server |

Nên dùng **VerifyFull** cho database kết nối qua internet.

## SSH tunnel

Với database nằm sau bastion, mở tab **SSH/SSL** và bật tunnel. Bạn có thể đăng nhập bằng mật khẩu, file private key hoặc SSH agent, và thêm jump host.

Lần đầu kết nối tới một server, Tsukori hiện fingerprint của server đó. Hãy so với fingerprint mà quản trị viên cung cấp trước khi tin cậy.

## Mật khẩu

Khi bạn chọn lưu mật khẩu, Tsukori lưu vào Windows Credential Manager, macOS Keychain hoặc Linux Secret Service.
