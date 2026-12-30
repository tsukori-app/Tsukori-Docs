---
title: "Dự án, file và Git"
description: "Tách riêng công việc và dùng file SQL trong thư mục của bạn."
---

## Dự án

Mỗi dự án có kết nối, cài đặt và console riêng. Riêng cài đặt AI dùng chung cho mọi dự án. Những gì bạn có trước khi tạo dự án thứ hai nằm trong dự án mặc định.

![Hộp thoại Dự án](../../../assets/screens/vi/projects.webp)

Bấm vào tên dự án trên thanh tiêu đề để tạo, đổi tên, xóa hoặc chuyển dự án. Chuyển dự án sẽ khởi động lại ứng dụng, nên hãy lưu công việc và chờ các truy vấn chạy xong trước. Xóa dự án sẽ xóa các console của dự án đó trên máy.

## File

![Khung Files với ba file truy vấn](../../../assets/screens/vi/files.webp)

`Alt+4` (`⌘4`) mở khung **Files**. Khung này liệt kê file truy vấn theo kết nối, và các file `.sql` trong thư mục bạn thêm bằng **Thêm thư mục**. Bỏ một thư mục khỏi khung không xóa gì trên ổ đĩa.

## Git

Với script nằm trong thư mục đã thêm và thư mục đó là repository Git, khung Files có thể:

- so sánh với commit gần nhất (**So với HEAD**)
- xem ai đã sửa từng dòng (**Tác giả dòng**)
- commit file
- đổi nhánh, pull và push

Hãy lưu script trước. Sau khi đổi nhánh hoặc pull, mở lại script để tải thay đổi từ ổ đĩa; các tab chưa lưu vẫn giữ nội dung của chúng.

:::caution
Git có thể chạy hook của repository. Chỉ tiếp tục nếu bạn tin cậy repository đó.
:::
