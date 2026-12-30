---
title: "Nhập, xuất và sao chép"
description: "Chuyển dữ liệu với file và giữa các kết nối."
---

## Nhập file

Chọn **Nhập từ file…** trên thanh công cụ của bảng, hoặc trong menu chuột phải của schema. Tsukori đọc được `.csv`, `.tsv`, `.txt`, `.xlsx`, `.xlsm`, `.xls` và `.ods`.

1. Thêm một hoặc nhiều file. Mỗi file vào một bảng mới riêng, hoặc tất cả vào bảng đang mở.
2. Kiểm tra mã hóa, ký tự phân cách và cách ghép cột của file với cột của bảng. Với bảng mới, Tsukori đọc mọi dòng để chọn kiểu cột. Bạn có thể sửa câu `CREATE TABLE` trước khi chạy.
3. Bắt đầu nhập. File bị lỗi không làm dừng các file khác: nó ở lại trong hộp thoại để bạn sửa và chạy lại.

Trong bảng mới, các giá trị như `+84901234567` hoặc `00701` được giữ dạng chữ, vì cột số sẽ làm chúng thay đổi.

Bạn có thể dừng ở lỗi đầu tiên, để `NULL` cho giá trị không hợp, hoặc ghi các dòng bị từ chối ra file. Với bảng đã có, **Tắt index và trigger** giúp nhập nhanh hơn khi dữ liệu lớn. Tùy chọn này tắt trigger trên PostgreSQL, tắt trigger, khóa ngoại và check trên SQL Server, và tạm hoãn cập nhật index không duy nhất trên MySQL. Tất cả trở lại trạng thái cũ khi nhập xong. Nếu không khôi phục được, Tsukori hiện SQL để bạn khôi phục.

## Xuất

**Xuất dữ liệu** trên thanh công cụ của bảng lưu bảng hoặc kết quả ra file, hoặc chép vào clipboard.

| Định dạng | Ghi chú |
| --- | --- |
| CSV, TSV | Hoặc định dạng CSV của riêng bạn |
| JSON, JSON Lines | |
| SQL | Câu lệnh `INSERT` hoặc `UPDATE` |
| Excel | Chỉ xuất ra file |
| HTML, XML, Markdown | |

**Định dạng CSV…** cho phép đặt ký tự phân cách, dấu nháy, ký tự xuống dòng và chữ thay cho `NULL`, có xem trước ngay. **Chặn công thức khi mở bằng bảng tính** ngăn bảng tính chạy một giá trị như công thức.

Nếu việc xuất bị lỗi hoặc bị hủy, file cũ vẫn giữ nguyên.

Để chỉ sao chép một số dòng, hãy chọn chúng, nhấp chuột phải và dùng **Sao chép dòng dạng**. **Điều kiện WHERE** tạo điều kiện tìm đúng các dòng đó.

## Chép bảng sang kết nối khác

Mở cả hai kết nối, nhấp chuột phải vào một bảng và chọn **Chép bảng sang…**. Đích có thể là bảng mới hoặc bảng đã có, kể cả trên loại database khác.

- Bảng mới có các cột và khóa chính. Giá trị mặc định, index và ràng buộc khác không được chép.
- Với bảng đã có, các dòng được thêm vào dữ liệu hiện tại.
- Nếu có giá trị không hợp, việc chép dừng lại và báo cột cùng giá trị đó.
