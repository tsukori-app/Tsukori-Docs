---
title: "Trình soạn SQL"
description: "Viết, kiểm tra và chạy SQL."
---

Mở query console bằng `Ctrl+T` (`⌘T`). Console được lưu lại, và `Ctrl+Shift+T` (`⌘⇧T`) mở lại console vừa đóng. Phím trên trang này thuộc bộ mặc định; xem bộ còn lại ở [Phím tắt](/vi/shortcuts/).

![Console có hai câu lệnh, mỗi câu một tab kết quả](../../../assets/screens/vi/sql-results.webp)

## Thanh công cụ

| Nút | Việc làm |
| --- | --- |
| Chạy | Chạy vùng chọn hoặc câu lệnh tại con trỏ |
| **Kết quả trong trình soạn thảo** | Hiện kết quả ngay dưới câu lệnh |
| **Lịch sử truy vấn** | Liệt kê các truy vấn đã chạy |
| **Xem tham số** | Liệt kê tham số của truy vấn |
| **Cài đặt** | Mở phần cài đặt |
| **Tx: Tự động** | Chọn cách kết thúc [giao dịch](#giao-dịch) |
| Dừng | Dừng truy vấn đang chạy |
| Kết nối và schema, bên phải | Chọn nơi console chạy |

## Chạy SQL

- `Ctrl+Enter` (`⌘↵`) chạy đoạn đang chọn, hoặc câu lệnh tại con trỏ.
- Để đổi phần được chạy khi bạn không chọn đoạn nào, mở **Cài đặt → Chung**: câu lệnh, từ đó tới hết, toàn bộ script, hoặc hỏi mỗi lần.
- `Ctrl+F2` (`⌘F2`) dừng truy vấn của tab đang mở.

Script chạy lần lượt từng câu lệnh và dừng ở lỗi đầu tiên. Các câu lệnh trước lỗi vẫn có hiệu lực. Nếu muốn hoàn tác tất cả, bật **Chạy script trong một giao dịch** trong cài đặt trình soạn thảo. Tùy chọn này dùng được với PostgreSQL, SQL Server, MySQL và SQLite, ở **Tx: Tự động**, khi không có giao dịch đang mở và script không tự bắt đầu hay kết thúc giao dịch.

Tsukori hỏi trước khi chạy `DELETE` hoặc `UPDATE` thiếu `WHERE`.

Dấu ở lề cho biết mỗi câu lệnh kết thúc ra sao: dấu xanh là thành công, dấu đỏ là lỗi.

### Kết quả

Mỗi câu lệnh trả về dòng có một tab kết quả riêng, tối đa 20 tab. Truy vấn hiện 500 dòng đầu, rồi đọc tiếp khi bạn cuộn tới cuối hoặc chọn **Tải thêm** hay **Tất cả các dòng**. Trong một script, chỉ câu lệnh cuối tải thêm được, trừ khi script chạy trong một giao dịch. Sắp xếp, lọc và sao chép chỉ dùng các dòng đã tải.

- Ghim tab kết quả để giữ lại cho lần chạy sau. Bạn cũng có thể đổi tên hoặc mở nó thành tab riêng.
- **Output** liệt kê từng câu lệnh kèm thời gian, số dòng và lỗi. `Alt+8` (`⌘8`) mở tab này.
- **Kết quả trong trình soạn thảo** hiện kết quả ngay dưới câu lệnh. Mặc định tùy chọn này tắt.
- Bạn có thể [sửa kết quả như một bảng](/vi/data-grid/#sửa-dữ-liệu) khi câu `SELECT` đơn giản có đủ các cột khóa chính. Console phải ở **Tx: Tự động** và không có giao dịch đang mở.

![Tab Output sau khi chạy](../../../assets/screens/vi/sql-output.webp)

### Tham số

Viết `:name` trong truy vấn, Tsukori sẽ hỏi giá trị khi bạn chạy.

```sql
SELECT * FROM orders WHERE customer_id = :customer;
```

![Hộp thoại hỏi giá trị của customer và minimum](../../../assets/screens/vi/sql-parameters.webp)

Số, `true`, `false` và `NULL` được dùng như bạn gõ. Giá trị khác trở thành chữ, kể cả `007` và `1e5`. Ô trống nghĩa là `NULL`. **Chạy nguyên bản** gửi truy vấn mà vẫn giữ các tên tham số.

### Lịch sử

Nhấn `Ctrl+Alt+E` (`⌥⌘E`) để tìm các truy vấn đã chạy, kể cả từ những lần mở ứng dụng trước.

![Lịch sử truy vấn với phần xem trước của truy vấn đang chọn](../../../assets/screens/vi/query-history.webp)

Gõ để lọc danh sách, rồi chọn **Chèn vào console**, **Thay toàn bộ console**, **Sao chép** hoặc **Xóa khỏi lịch sử**. **Chỉ kết nối này** ẩn truy vấn của các kết nối khác.

## Giao dịch

Mỗi console có phiên riêng, nên biến, bảng tạm và lệnh `BEGIN` bạn gõ chỉ nằm trong console đó. Các console dùng chung một phiên nếu bạn chọn vậy cho kết nối, hoặc, ở **Tx: Tự động**, nếu không mở được thêm phiên. Chuyển console từ **Tx: Tự động** sang **Tx: Thủ công** để tự commit hoặc rollback. Tính năng này dùng được với PostgreSQL, MySQL, SQL Server và file SQLite. Với ba loại đầu, bạn còn chọn được mức cô lập.

Khi bạn đóng console còn giao dịch đang mở, ứng dụng sẽ hỏi trước.

## Gợi ý và định dạng

Gợi ý hiện ra khi bạn gõ và dựa trên schema của bạn. Nhấn `Ctrl+Space` (`⌃Space`) để tự mở, `Tab` hoặc `Enter` để chọn.

![Gợi ý các cột của customers kèm chi tiết của cột id](../../../assets/screens/vi/sql-completion.webp)

Khung cạnh danh sách hiện kiểu của cột, khóa và một ví dụ. `★` đánh dấu lựa chọn tốt nhất, `↑` là mục bạn mới dùng.

`Ctrl+Alt+L` (`⌥⌘L`) định dạng script. Đổi kiểu định dạng trong **Cài đặt → Định dạng mã SQL**.

### Mẫu gõ nhanh

Mẫu gõ nhanh là một từ ngắn mở rộng thành SQL. Gõ từ đó rồi chọn nó trong danh sách gợi ý. Có sẵn ba mẫu:

| Từ | Viết ra |
| --- | --- |
| `cnt` | `SELECT count(*)` cho một bảng |
| `cte` | Truy vấn `WITH` bao quanh vùng chọn |
| `tx` | `BEGIN` và `COMMIT` bao quanh vùng chọn |

Để đặt vùng chọn vào trong mẫu, nhấn `Ctrl+Alt+J` (`⌥⌘J`). Thêm mẫu của bạn trong **Cài đặt → Tự động hoàn thành**.

## Lỗi và sửa nhanh

Trình soạn thảo gạch chân chuỗi và ngoặc chưa đóng, câu lệnh không đọc được, bảng và cột không có trong schema đã tải, `UPDATE` hoặc `DELETE` thiếu `WHERE`, và lỗi của lần chạy gần nhất. Nhấn `F2` hoặc `Shift+F2` để chuyển giữa các lỗi.

Nhấn `Alt+Enter` (`⌥↵`) để sửa nhanh: thay `*` bằng danh sách cột, thêm hoặc đổi alias, sửa tên bảng, hoặc tạo bảng mà lệnh `INSERT` cần.

![Tên bảng gõ sai và mục sửa nhanh để chữa lại](../../../assets/screens/vi/sql-quick-changes.webp)

Để chuột trên bảng, cột hoặc hàm, hoặc nhấn `Ctrl+Q` (`F1` trên macOS), để xem cột, khóa và comment. Nhấn lần nữa để xem thêm 10 dòng đầu. `Ctrl`+nhấp (`⌘`+nhấp) mở bảng.

Lệnh `INSERT` hiện tên cột trước mỗi giá trị. **Sửa các dòng INSERT dạng bảng** trong menu chuột phải mở các dòng đó thành bảng.

## Làm việc với script dài

- Gập một khối bằng mũi tên cạnh số dòng, hoặc bằng `Ctrl+-` và `Ctrl++` (`⌘-` và `⌘+`). `-- region` và `-- endregion` đánh dấu khối của riêng bạn.
- Bản đồ thu nhỏ hiện toàn bộ script. Bạn có thể tắt trong Cài đặt.
- **Chia phải** và **Chia xuống** trong menu của tab cho phép xem hai script cùng lúc. `F6` chuyển giữa hai khung.
