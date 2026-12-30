---
title: "Kết nối"
description: "Kết nối trực tiếp tới database hoặc qua SSH tunnel."
---

Mở hộp thoại kết nối bằng `Ctrl+Alt+Shift+S` (`⌘;` trên macOS). Điền các trường, hoặc dán một URL kết nối rồi chọn **Phân tích** để tự điền. **Kiểm tra kết nối** thử thông tin mà không lưu.

Trong danh sách, nhấp một lần để chọn và nhấp đúp để kết nối. Bạn cũng có thể nhân bản, di chuyển, xóa kết nối đang chọn, hoặc chép URL không kèm mật khẩu. **Áp dụng** lưu thay đổi mà không kết nối.

## URL kết nối

| Database | Scheme |
| --- | --- |
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` (TLS) |
| Redis, Valkey | `redis://`, `valkey://`, `rediss://` và `valkeys://` (TLS) |
| MongoDB | `mongodb://`, `mongodb+srv://` (TLS) |
| SQLite, DuckDB | `sqlite://`, `duckdb://` kèm đường dẫn file |

Ứng dụng đọc cả cài đặt TLS và file chứng chỉ trong URL. URL có chế độ TLS lạ, hoặc có file chứng chỉ mà database không dùng được, sẽ bị từ chối.

## Đăng nhập

Tên người dùng và mật khẩu dùng được ở mọi nơi cần đăng nhập. Một số database có thêm cách khác, chọn ở tab **Chung**:

| Database | Cách đăng nhập khác |
| --- | --- |
| PostgreSQL | File `pgpass` hoặc mã IAM |
| SQL Server | Windows hoặc Microsoft Entra ID |
| MongoDB | Chứng chỉ client X.509 |

Để dùng X.509 với MongoDB, hãy chọn **Verify Full**, dùng một file PEM chứa cả chứng chỉ client và khóa, và kết nối không qua SSH tunnel.

Tab này cũng nhận named instance của SQL Server, socket cục bộ của PostgreSQL và MySQL, replica set của MongoDB, và Sentinel hoặc Cluster của Redis.

Khi bạn chọn lưu mật khẩu, Tsukori lưu vào Windows Credential Manager, macOS Keychain hoặc Linux Secret Service.

## File

Với SQLite và DuckDB, hãy chọn một file. Nếu file không tồn tại, Tsukori hỏi trước khi tạo database mới, trống.

## Môi trường và chế độ chỉ đọc

Gắn nhãn **Local**, **Staging** hoặc **Production** cho từng kết nối. Kết nối Production mặc định chỉ đọc, nên sửa nhầm cũng không ảnh hưởng tới dữ liệu thật. Bạn có thể đặt chỉ đọc cho bất kỳ kết nối nào ở tab **Tùy chọn**, hoặc khóa và mở khóa kết nối đang mở trên thanh tiêu đề.

Kết nối chỉ đọc chỉ chạy những câu lệnh chắc chắn là lệnh đọc. PostgreSQL, MySQL, ClickHouse, SQLite và DuckDB cũng tự từ chối lệnh ghi.

## TLS

| Chế độ | Cách hoạt động |
| --- | --- |
| Disable | Không dùng TLS |
| Prefer | Dùng TLS nếu server hỗ trợ (mặc định) |
| Require (TLS) | Từ chối kết nối nếu không có TLS |
| Verify CA | Bắt buộc TLS và kiểm tra bên ký chứng chỉ, không kiểm tra tên host. Chỉ có ở PostgreSQL |
| Verify Full | Bắt buộc TLS, kiểm tra cả chứng chỉ và tên host |

Nên dùng **Verify Full** cho database kết nối qua internet. Kết nối PostgreSQL và MySQL còn dùng được file CA riêng, và chứng chỉ client kèm khóa.

## SSH tunnel

Với database nằm sau bastion, mở tab **SSH/SSL** và bật tunnel. Bạn có thể đăng nhập bằng mật khẩu, file private key hoặc SSH agent, và thêm jump host.

Mỗi cấu hình SSH có tên, nên nhiều kết nối dùng chung được. **Thử SSH** chỉ kiểm tra tunnel. Khi kết nối thất bại, thông báo cho biết lỗi nằm ở SSH hay ở database.

Lần đầu kết nối tới một server, Tsukori hiện fingerprint của server đó. Hãy so với fingerprint mà quản trị viên cung cấp trước khi tin cậy. Ứng dụng tuân theo các host đã biết và khóa bị thu hồi trong file `known_hosts` của bạn.

## Tùy chọn

Tab **Tùy chọn** chứa cài đặt cho các phiên của một kết nối:

- **Schema** và **Đối tượng**: mẫu tên mà trình duyệt database hiển thị, ví dụ `public, app_*`. `!tmp_*` để bỏ qua các tên đó.
- Giao dịch thủ công trong console mới (PostgreSQL, MySQL, SQL Server và file SQLite).
- Một phiên chung cho mọi console (PostgreSQL, SQL Server, SQLite và DuckDB). Không dùng cùng lúc với giao dịch thủ công.
- Chỉ tải cấu trúc khi làm mới.
- Giữ kết nối và giới hạn thời gian rảnh: số giây giữa hai lần kiểm tra, và số giây không dùng trước khi tự ngắt.
- **Múi giờ** (PostgreSQL và MySQL) và **SQL khởi động**, áp dụng cho mỗi phiên mới. Chúng chỉ hiện khi driver hỗ trợ.

Tab **Nâng cao** nhận các cài đặt phiên như `statement_timeout`, `sql_mode` hoặc `busy_timeout`, và gợi ý những tên mà driver biết. Đừng ghi mật khẩu vào hai tab này, vì nội dung được lưu không mã hóa.

## Thư mục và màu

Nhấp chuột phải vào một kết nối để chuyển vào thư mục hoặc chọn màu. Màu này hiện ở các dòng của kết nối trong trình duyệt database, trên tab và thanh trạng thái. Kết nối không có màu sẽ lấy màu của thư mục. Production có màu đỏ cho tới khi bạn chọn màu khác.

## Database trên cloud

Hộp thoại kết nối có thể liệt kê database RDS, Cloud SQL và Azure. Tính năng này dùng công cụ dòng lệnh của nhà cung cấp, bạn cần cài và đăng nhập trước. Database bạn chọn được thêm dưới dạng kết nối chỉ đọc.
