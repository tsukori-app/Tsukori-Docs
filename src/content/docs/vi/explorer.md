---
title: "Trình duyệt database và sơ đồ ER"
description: "Tìm bảng, tìm mọi nơi và vẽ quan hệ giữa các bảng."
---

## Trình duyệt database

Trình duyệt liệt kê các kết nối cùng database, schema, bảng, view, routine và sequence của chúng. Với PostgreSQL, MySQL, SQL Server và ClickHouse, trình duyệt liệt kê mọi database của server. Mở rộng một bảng để xem cột, khóa, index, check và trigger.

![Trình duyệt database với các bảng của schema shop](../../../assets/screens/vi/explorer.webp)

Con số cạnh mỗi bảng là số dòng ước tính. Chấm cạnh kết nối cho biết kết nối có đang mở không.

### Việc thường làm

| Để | Hãy |
| --- | --- |
| Kết nối | Nhấp vào kết nối |
| Mở dữ liệu của bảng hoặc view | Nhấp đúp, hoặc nhấn `F4` |
| Mở mã nguồn | Nhấn `Ctrl+B` (`⌘B`) |
| Chọn database và schema được liệt kê | Bấm vào con số ở cuối dòng, ví dụ `2/2` |
| Lọc theo tên | Bấm kính lúp trên thanh công cụ rồi gõ |
| Đọc lại cấu trúc | Nhấn `Ctrl+F5` (`⌘R`) |

### Thanh công cụ

Hàng đầu dành cho khung:

| Nút | Việc làm |
| --- | --- |
| **Chọn bảng đang mở** | Tìm bảng của tab đang mở trong cây |
| **Mở rộng tất cả**, **Thu gọn tất cả** | Mở hoặc đóng mọi nhánh |
| **Tùy chọn trình duyệt** | Chọn những gì cây hiển thị |
| **Ẩn** | Ẩn khung |

Hàng thứ hai tác động lên mục đang chọn: **Tạo mới...**, **Thuộc tính kết nối...**, **Làm mới schema**, **Ngắt kết nối**, **Tới console...**, **Mở dữ liệu bảng** và **Mở mã nguồn**. Khi khung hẹp, một số nút chuyển vào **Thêm thao tác**.

### Tùy chọn trình duyệt

![Menu tùy chọn của trình duyệt](../../../assets/screens/vi/explorer-options.webp)

- **Chọn theo tab đang mở** chọn bảng của mỗi tab bạn chuyển tới.
- **Mở bảng bằng một lần bấm** mở bảng mà không cần nhấp đúp.
- Các mục **Hiện** ẩn hoặc hiện từng loại đối tượng, ghi chú, số dòng ước tính và nhánh rỗng.
- **Gom theo tiền tố tên** đặt các bảng như `order` và `order_items` dưới cùng một dòng.
- **Đặt cột ngay dưới bảng** bỏ nhánh nằm giữa bảng và các cột.

### Menu của bảng

![Menu chuột phải của một bảng](../../../assets/screens/vi/table-menu.webp)

| Mục | Việc làm |
| --- | --- |
| **Mở dữ liệu bảng** | Mở [lưới dữ liệu](/vi/data-grid/) |
| **Xem sơ đồ bảng liên quan** | Vẽ bảng cùng các bảng mà nó tham chiếu |
| **Sửa bảng...** | [Sửa cột, khóa và chỉ mục](/vi/tables/) |
| **Console mới (SELECT *)** | Mở console có sẵn truy vấn trên bảng |
| **Đếm dòng (SELECT count(*))** | Đếm chính xác số dòng |
| **Tạo câu SQL**, **Sao chép** | Viết một câu lệnh, hoặc chép tên, danh sách cột hay câu `CREATE TABLE` |
| **Xuất bảng** | [Lưu bảng ra file](/vi/import-export/#xuất) |
| **Tìm toàn văn...** | [Tìm chữ trong các dòng](#tìm-toàn-văn) |
| **So sánh dữ liệu với...** | [So sánh với bảng khác](/vi/compare/) |
| **Chép bảng sang…** | [Chép sang kết nối khác](/vi/import-export/#chép-bảng-sang-kết-nối-khác) |

### Menu của schema

![Menu chuột phải của một schema](../../../assets/screens/vi/schema-menu.webp)

Từ schema, bạn còn có thể tạo bảng, [sinh SQL](/vi/tables/#sinh-sql) cho mọi thứ bên trong, [so sánh](/vi/compare/#so-sánh-hai-schema) với schema khác và vẽ sơ đồ.

## Tìm kiếm

`Ctrl+P` (`⌘P`) đi tới bảng, console hoặc kết nối. Nhấn `Shift` hai lần để tìm mọi nơi, gồm cả cột, view, routine và file SQL. Xem [Tìm mọi thứ](/vi/interface/#tìm-mọi-thứ).

### Tìm toàn văn

Tìm toàn văn tìm một đoạn chữ trong các dòng của bảng. Hãy dùng khi bạn biết giá trị nhưng không biết nó nằm ở đâu.

![Tìm toàn văn "example", kết quả nằm trong bảng customers](../../../assets/screens/vi/full-text-search.webp)

1. Nhấp chuột phải vào bảng, schema hoặc kết nối và chọn **Tìm toàn văn...**, hoặc nhấn `Ctrl+Alt+Shift+F` (`⌥⇧⌘F`).
2. Gõ chữ cần tìm. Chọn **Phân biệt hoa thường** hoặc **Khớp cả từ** nếu cần.
3. Chọn loại cột cần đọc: **Chữ**, **Số**, **Ngày giờ**, hoặc **JSON, UUID và loại khác**.
4. Chọn **Tìm**. **Dừng** kết thúc sớm.
5. Nhấp đúp vào một bảng trong danh sách để mở các dòng khớp.

Mỗi bảng hiện tối đa 50 dòng và được tìm trong tối đa 30 giây. Hãy bỏ chọn những bảng bạn không cần, vì việc tìm có thể phải đọc hết bảng.

## Sơ đồ ER

`Ctrl+Alt+Shift+U` (`⌥⇧⌘U`) vẽ schema của bảng đang mở và các khóa ngoại trong đó. Nếu không mở bảng nào, sơ đồ gồm mọi bảng được liệt kê. Với schema lớn, nhấp chuột phải vào một bảng và chọn **Xem sơ đồ bảng liên quan**.

![Sơ đồ ER của schema shop](../../../assets/screens/vi/er-diagram.webp)

Kéo một bảng để di chuyển nó, kéo nền để di chuyển cả sơ đồ.

| Nút | Việc làm |
| --- | --- |
| **Tìm bảng…** | Tìm bảng theo tên |
| **Chỉ cột khóa**, **Tất cả cột** | Chọn các cột được vẽ |
| **Suy luận khóa ngoại** | Đoán quan hệ từ tên cột, dùng cho schema không khai báo khóa ngoại |
| **Hiện ghi chú khi rê chuột** | Hiện ghi chú của bảng hoặc cột dưới con trỏ |
| **Độ quan trọng của bảng** | Đánh dấu các bảng có nhiều liên kết nhất |
| **Chép sơ đồ dạng Mermaid** | Chép sơ đồ dưới dạng chữ. Nút thứ hai chỉ chép các bảng bạn chọn bằng `Shift`+nhấp |
| **Kiểu đường** | Thẳng, vuông góc hoặc cong |
| **Đầu đường** | Chân chim hoặc mũi tên |
| Thu phóng | Phóng to, thu nhỏ, hoặc vừa khung |
| **Xếp lại** | Sắp xếp lại các bảng |

Để viết SQL của bảng hoặc schema, xem [Sinh SQL](/vi/tables/#sinh-sql).
