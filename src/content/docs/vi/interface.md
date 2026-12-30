---
title: "Cửa sổ chính"
description: "Từng phần của cửa sổ Tsukori dùng để làm gì."
---

![Cửa sổ chính với trình duyệt database bên trái và bảng orders đang mở trong một tab](../../../assets/screens/vi/main-window.webp)

Ảnh trong tài liệu dùng database mẫu của một quán cà phê. Bấm vào ảnh để phóng to.

## Các vùng của cửa sổ

| Vùng | Việc bạn làm ở đó |
| --- | --- |
| Thanh tiêu đề | Mở menu chính, chuyển dự án, tìm mọi nơi, mở cài đặt, đổi giao diện sáng và tối |
| Dải công cụ, ngoài cùng bên trái | Mở trình duyệt database, file, kết nối và SQL console |
| Khung bên | Xem [trình duyệt database](/vi/explorer/) hoặc [file](/vi/projects-files/#file) của bạn |
| Các tab | Làm việc với bảng, console và sơ đồ |
| Khung dưới | Xem output và kết quả của console, lịch sử của bảng, hoặc các phiên đang mở |
| Thanh trạng thái | Xem kết nối, thông báo gần nhất và vị trí con trỏ |

## Dải công cụ

| Nút | Mở |
| --- | --- |
| **Trình duyệt cơ sở dữ liệu** | Cây các kết nối. Bấm lần nữa, hoặc nhấn `Alt+1` (`⌘1`), để ẩn khung |
| **Files** | File truy vấn và thư mục đã thêm. `Alt+4` (`⌘4`) |
| **Kết nối / Nguồn dữ liệu** | Hộp thoại kết nối. Chấm xanh cho biết đang có kết nối mở |
| **Trình soạn thảo SQL** | Console gần nhất, hoặc console mới |
| **Khung dưới** | Khung dưới của tab đang mở |
| **Cài đặt** | Phần [cài đặt](/vi/settings/) |

## Các tab

Mỗi bảng, console và sơ đồ mở trong tab riêng. Dấu **+** ở cuối hàng tab mở console mới.

Nhấp chuột phải vào tab để:

- xem hai tab cùng lúc bằng **Chia phải** hoặc **Chia xuống**, hoặc chuyển tab bằng **Chuyển sang khung kia**. `F6` chuyển giữa hai khung
- đổi tên, lưu hoặc nhân đôi console
- đóng tab đó, các tab khác, hoặc các tab bên phải

Bấm chuột giữa vào tab cũng đóng tab. `Ctrl+Shift+T` (`⌘⇧T`) mở lại console vừa đóng.

## Thanh trạng thái

- **Phiên ứng dụng** mở danh sách [kết nối và truy vấn đang chạy](/vi/sessions/#phiên-ứng-dụng).
- Đường dẫn bên cạnh cho biết kết nối, schema và đối tượng của tab đang mở.
- Hình chuông liệt kê các thông báo trước đó.
- Khi đang ở console, bạn còn thấy dòng và cột, cùng độ thụt lề, ký tự xuống dòng và mã hóa của file. Bấm vào một trong ba mục sau để đổi.
- Khi bạn chọn các số trong lưới, tổng, trung bình, nhỏ nhất và lớn nhất hiện ở đây.
- Hình ổ khóa cho biết kết nối có đang chỉ đọc không. Bấm vào để khóa hoặc mở khóa.

## Tìm mọi thứ

Nhấn `Shift` hai lần để tìm mọi nơi, hoặc `Ctrl+P` (`⌘P`) để đi tới bảng, console hay kết nối.

![Tìm "ord", danh sách có bảng và cột](../../../assets/screens/vi/search-everywhere.webp)

1. Gõ một phần của tên.
2. Chọn một nhóm như **bảng**, **cột**, **Files** hoặc **Lệnh** để chỉ xem nhóm đó.
3. Di chuyển bằng phím mũi tên rồi nhấn `Enter`.

`Ctrl+Shift+A` (`⇧⌘A`) liệt kê các lệnh của ứng dụng. Hãy dùng khi bạn biết mình muốn làm gì nhưng không nhớ nút nằm ở đâu.
