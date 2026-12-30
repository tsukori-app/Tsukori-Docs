---
title: "Driver và giao diện màu"
description: "Cài, cập nhật và gỡ plugin."
---

Driver database và giao diện màu đều là plugin. Mở **Cài đặt → Plugin Cơ sở dữ liệu** để quản lý.

## Cài và cập nhật

![Danh sách plugin](../../../assets/screens/vi/settings-plugins.webp)

Gõ vào ô tìm để tìm plugin, hoặc chỉ hiện plugin đã cài hay chưa cài.

Chọn **Cài đặt** cạnh một plugin. Driver mới dùng được ngay, không cần khởi động lại. Nếu bạn mở kết nối mà chưa có driver, Tsukori đề nghị cài.

**Kiểm tra cập nhật** tìm phiên bản mới, và plugin chính thức có thể tự cập nhật. Nếu cập nhật lỗi, phiên bản đang cài vẫn được giữ.

## Giao diện màu

Cài giao diện màu từ cùng danh sách, rồi chọn trong **Cài đặt → Giao diện**. Bạn cũng có thể dùng giao diện sáng và tối có sẵn, hoặc theo hệ điều hành. Giao diện màu chỉ chứa màu và không chạy mã.

## Plugin từ nguồn khác

Bạn có thể cài plugin từ địa chỉ HTTPS hoặc file `.tsukori-plugin`.

:::caution
Tsukori không kiểm tra các plugin này. Driver chạy như một chương trình trên máy bạn và thấy được mật khẩu cùng truy vấn của các kết nối dùng nó. Chỉ cài khi bạn tin cậy tác giả.
:::

Để tự làm driver hoặc giao diện màu, xem [Viết plugin](/vi/plugins/overview/) (tiếng Anh).
