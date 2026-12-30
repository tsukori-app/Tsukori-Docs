---
title: "So sánh dữ liệu và schema"
description: "Xem điểm khác nhau và đưa một bên về giống bên kia."
---

## So sánh dữ liệu hai bảng

Chọn một bảng trong trình duyệt và nhấn `Ctrl+D` (`⌘D`), hoặc nhấp chuột phải và chọn **So sánh dữ liệu với...**. Khi đang chọn hai bảng, hãy dùng **So sánh dữ liệu hai bảng...**. Hai bảng có thể nằm ở các kết nối và loại database khác nhau.

![Hai phiên bản của bảng products nằm cạnh nhau](../../../assets/screens/vi/compare-data.webp)

1. Kiểm tra các cột khóa. Các dòng được ghép cặp theo những cột này.
2. Bỏ qua các cột được phép khác, ví dụ thời điểm sửa, và đặt dung sai cho số nếu cần.
3. So sánh. Các dòng hiện cạnh nhau; **Chỉ hiện khác biệt** ẩn các dòng giống nhau.

| Màu | Ý nghĩa |
| --- | --- |
| Vàng | Giá trị khác nhau |
| Xanh lá | Chỉ bảng bên trái có dòng này |
| Đỏ | Chỉ bảng bên phải có dòng này |

Hai mũi tên chuyển tới khác biệt trước và sau, nút nằm giữa hai tên đổi chỗ hai bảng. Dòng dưới cùng đếm số dòng của từng loại.

**Mở SQL đồng bộ trong console** viết script đưa bảng bên phải về giống bảng bên trái. Các dòng chỉ có ở bảng bên phải chỉ bị xóa khi bạn bật tùy chọn đó. Không có gì tự chạy: hãy đọc script rồi mới chạy. Nếu script lớn hơn 5 MB, hãy chép bảng thay vì đồng bộ.

Nếu chưa đọc hết các dòng, kết quả sẽ ghi rõ là so sánh chưa đầy đủ.

## So sánh hai schema

Nhấp chuột phải vào một schema và chọn **So sánh schema...**. Hai schema phải thuộc cùng loại database.

![Khác biệt giữa schema shop và shop_staging, kèm script](../../../assets/screens/vi/compare-schemas.webp)

1. Chọn nguồn và đích. Đích là bên sẽ thay đổi.
2. Chọn những khác biệt bạn muốn áp dụng và đọc SQL của từng mục.
3. Chọn **Mở trong console** để lấy script, hoặc **Chạy** để sửa đích trực tiếp.

| Dấu | Script làm gì ở đích |
| --- | --- |
| `+` | Tạo đối tượng |
| `~` | Sửa đối tượng |
| `-` | Xóa đối tượng |

Bên dưới danh sách, **Xem trước script** hiện script, **Thuộc tính** hiện các thuộc tính đã thay đổi của dòng đang chọn, và **DDL** hiện định nghĩa của nó ở hai bên. **Hiện cả phần giống nhau** liệt kê thêm những gì giống nhau.

Trước khi chạy, Tsukori cho biết có bao nhiêu câu lệnh và bao nhiêu thứ sẽ bị xóa kèm dữ liệu.

:::caution
Cột bị đổi tên trông giống như một cột bị xóa và một cột được thêm. Xóa cột sẽ mất dữ liệu, nên nếu đó là đổi tên, hãy đổi tên trước.
:::
