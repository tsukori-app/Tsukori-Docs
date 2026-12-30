---
title: "Tạo và sửa bảng"
description: "Sửa cột, khóa và index bằng hộp thoại, và sinh SQL."
---

## Sửa bảng

Mở một bảng và nhấn `Ctrl+F6` (`⌘F6`), hoặc nhấp chuột phải vào bảng trong trình duyệt và chọn **Sửa bảng...**.

![Hộp thoại Sửa bảng với ghi chú mới và câu SQL sẽ chạy](../../../assets/screens/vi/modify-table.webp)

1. Chọn cột, khóa, khóa ngoại, ràng buộc kiểm tra hoặc chỉ mục trong danh sách bên trái.
2. Sửa các trường bên phải.
3. Đọc các câu lệnh ở phần **Xem trước**. Chúng thay đổi khi bạn gõ.
4. Chọn **Chạy**, hoặc **Mở trong console** để sửa script trước.

Các nút phía trên danh sách dùng để thêm, bỏ, nhân bản, chuyển lên hoặc chuyển xuống một mục.

| Mục | Bạn đặt được |
| --- | --- |
| Cột | Tên, chú thích, kiểu, mặc định, **Not null**, **Khóa chính** và **Tự tăng** |
| Khóa | Các cột của khóa |
| Khóa ngoại | Các cột, bảng và cột mà nó trỏ tới, việc xảy ra khi xóa và khi sửa |
| Ràng buộc kiểm tra | Điều kiện |
| Chỉ mục | Các cột và có duy nhất hay không |

Những gì làm được tùy theo database. Chỉ mục đã có chỉ đổi tên hoặc xóa được: muốn sửa, hãy nhân bản, sửa bản sao rồi xóa bản cũ. Nếu database không sửa được một mục trên bảng đã có, hộp thoại sẽ báo.

:::caution
Bỏ một cột sẽ xóa dữ liệu của cột đó. Hãy đọc phần xem trước rồi mới chọn **Chạy**.
:::

Không chạy được gì trên kết nối chỉ đọc. Hãy mở khóa trước.

## Tạo bảng

1. Chọn một schema trong trình duyệt.
2. Chọn **Tạo bảng mới...** trong menu **+**, hoặc trong menu chuột phải của schema.
3. Đặt tên bảng rồi thêm cột, khóa và chỉ mục.
4. Kiểm tra phần xem trước và chọn **Chạy**.

Menu **+** còn có **Cột mới...**, **Chỉ mục mới...** và **Schema mới...**.

![Menu + của trình duyệt](../../../assets/screens/vi/new-object.webp)

## Sửa view, routine hoặc trigger

Chọn đối tượng và nhấn `Ctrl+B` (`⌘B`) để mở mã nguồn. Khi database cho phép sửa, console có thêm ba nút:

| Nút | Việc làm |
| --- | --- |
| **Gửi thay đổi lên máy chủ** | Thay đối tượng bằng bản của bạn |
| **So sánh với máy chủ** | Hiện bản của bạn cạnh bản trên máy chủ |
| **Hoàn tác thay đổi** | Bỏ các thay đổi chưa gửi và trở lại bản gần nhất lấy từ máy chủ |

Nếu người khác đã sửa đối tượng sau khi bạn mở, không có gì được gửi. Bạn có thể so sánh hai bản và chọn một.

## Sinh SQL

`Ctrl+Alt+G` (`⌥⌘G`) viết lại SQL tạo bảng đang mở, hoặc cả database khi không mở bảng nào. Với một schema, nhấp chuột phải vào schema và chọn **Sinh SQL...**.

![SQL của bảng orders, các tùy chọn nằm bên trái](../../../assets/screens/vi/sql-generator.webp)

| Tùy chọn | Tác dụng |
| --- | --- |
| **Tên schema** | Ghi schema trước mỗi tên |
| **IF NOT EXISTS** | Bỏ qua bảng và chỉ mục đã có. Không dùng với SQL Server; chỉ mục thì chỉ với PostgreSQL, SQLite và DuckDB |
| **Xóa trước khi tạo** | Thêm câu `DROP` trước các câu `CREATE` |
| **Ràng buộc đặt sau các bảng** | Thêm khóa ngoại, khóa duy nhất và ràng buộc kiểm tra ở cuối, nên thứ tự các bảng không còn quan trọng. Không phải database nào cũng làm được |
| **Chỉ mục**, **Ghi chú**, **Trigger** | Đưa các phần này vào |

Chọn **Sao chép**, **Lưu ra file...** hoặc **Mở trong console** để lấy kết quả.

Nếu chỉ cần một câu lệnh, nhấp chuột phải vào bảng và chọn **Tạo câu SQL**, hoặc **Sao chép** để lấy tên, danh sách cột hay câu `CREATE TABLE`.
