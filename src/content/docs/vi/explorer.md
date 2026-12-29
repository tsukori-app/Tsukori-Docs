---
title: "Trình duyệt database và sơ đồ ER"
description: "Tìm bảng, tìm mọi nơi và vẽ quan hệ giữa các bảng."
---

## Trình duyệt database

Trong mỗi schema, trình duyệt liệt kê các bảng, view, routine và sequence. Với PostgreSQL, MySQL, SQL Server và ClickHouse, trình duyệt còn liệt kê các database của server. Mở rộng một bảng để xem cột, khóa, index, check và trigger.

- `F4` mở dữ liệu của bảng hoặc view đang chọn, `Ctrl+B` (`⌘B`) mở mã nguồn của nó.
- Nhấp chuột phải vào một đối tượng để xem thêm lệnh, ví dụ **Sửa bảng...** hoặc câu lệnh `CREATE`. Tsukori hiện SQL trước khi thay đổi bất cứ thứ gì.
- Con số ở cuối dòng của kết nối cho phép chọn database và schema được liệt kê.
- **Tùy chọn trình duyệt** ẩn các loại đối tượng, hiện comment và nhóm đối tượng theo tiền tố tên.

## Tìm kiếm

- `Ctrl+P` (`⌘P`) đi tới bảng, console hoặc kết nối.
- Nhấn `Shift` hai lần để tìm mọi nơi, gồm cả cột, view, routine và file SQL.
- `Ctrl+Alt+Shift+F` (`⌥⇧⌘F`) mở **Tìm toàn văn**, tìm một đoạn chữ trong các dòng của nhiều bảng, một schema hoặc cả kết nối. Tính năng này đọc mọi dòng của các bảng đã chọn nên có thể lâu với database lớn. Nhấp đúp vào một bảng trong danh sách để mở các dòng khớp.

## Sơ đồ ER

`Ctrl+Alt+Shift+U` (`⌥⇧⌘U`) vẽ schema hiện tại. Với schema lớn, nhấp chuột phải vào một bảng và chọn **Xem sơ đồ bảng liên quan**.

- Gõ tên để tìm bảng, và kéo bảng để sắp xếp.
- **Suy luận khóa ngoại** đoán quan hệ từ tên cột, dùng cho schema không khai báo khóa ngoại.
- **Độ quan trọng của bảng** đánh dấu các bảng có nhiều liên kết nhất.
- Chép sơ đồ, hoặc các bảng bạn chọn bằng `Shift`+nhấp, dưới dạng chữ Mermaid.

## Sinh SQL

`Ctrl+Alt+G` (`⌥⌘G`) viết lại SQL tạo một bảng hoặc mọi thứ trong schema. Bạn có thể sao chép, mở trong console hoặc lưu ra file.
