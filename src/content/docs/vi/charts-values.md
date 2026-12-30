---
title: "Biểu đồ và giá trị"
description: "Vẽ kết quả, xem và sửa từng bản ghi hoặc từng giá trị."
---

## Biểu đồ

![Biểu đồ cột số đơn hàng theo tháng, nằm dưới lưới](../../../assets/screens/vi/chart.webp)

1. Mở một bảng hoặc chạy truy vấn.
2. Chọn **Xem dạng** trên thanh công cụ, rồi **Hiện biểu đồ**. Biểu đồ mở bên dưới lưới.
3. Chọn loại biểu đồ bằng các nút bên trái.
4. Chọn trục X, một hoặc nhiều cột Y và cách gộp giá trị, ví dụ tổng hoặc trung bình. **+** thêm một chuỗi nữa.

Biểu đồ chỉ vẽ các dòng đã tải.

Có biểu đồ cột, đường, vùng, tròn, histogram, phân tán, bong bóng, chứng khoán và khoảng. **Tách theo** tạo một chuỗi cho mỗi giá trị của một cột. Nếu có hơn sáu giá trị, biểu đồ hiện năm giá trị gặp nhiều nhất và gộp phần còn lại vào **Other**.

Giữ `Ctrl` (`⌘`) và cuộn để phóng to, kéo để di chuyển. **Xuất PNG** lưu biểu đồ thành ảnh.

Thanh trạng thái hiện tổng, trung bình, nhỏ nhất và lớn nhất của các số bạn chọn.

## Khung bên cạnh lưới

Nút cuối trên thanh công cụ của lưới mở khung này.

![Tab Bản ghi với một sản phẩm](../../../assets/screens/vi/record.webp)

| Tab | Nội dung | Phím tắt |
| --- | --- | --- |
| **Bản ghi** | Dòng đang chọn, từng cột một. Bạn sửa được ngay tại đây | `Ctrl+Shift+Enter` (`⇧⌘↵`) |
| **Giá trị** | Một ô trong trình sửa lớn | `Shift+Enter` (`⇧↵`) |
| **Tổng hợp** | Số lượng, tổng, trung bình, trung vị, nhỏ nhất, lớn nhất và độ lệch chuẩn của các ô đang chọn | |

![Một giá trị JSON trong tab Giá trị](../../../assets/screens/vi/value-json.webp)

Tab **Giá trị** thay đổi theo loại giá trị:

- **JSON** và **XML** được tô màu và định dạng được. Lỗi JSON được đánh dấu.
- **Mảng PostgreSQL** được sửa dưới dạng danh sách.
- **Giá trị nhị phân** hiện dạng hex, còn PNG, JPEG, GIF và WebP hiện thành ảnh. Bạn có thể nạp giá trị từ file hoặc lưu ra file.
- **Giá trị không gian** được vẽ thành hình.

Nhấn `Ctrl+Enter` (`⌘↵`) để ghi giá trị vào ô, rồi gửi như mọi thay đổi khác.

### Nền bản đồ

Nền bản đồ phía sau giá trị không gian mặc định tắt. Khi bạn bật, máy chủ bản đồ nhận được số hiệu các mảnh bản đồ bạn xem, từ đó biết được khu vực hiển thị, và địa chỉ IP của bạn. Giá trị trong bảng vẫn ở trên máy bạn.
