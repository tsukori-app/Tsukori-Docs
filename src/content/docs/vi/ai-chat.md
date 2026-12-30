---
title: "Chat AI"
description: "Hỏi về schema, viết truy vấn và sửa lỗi."
---

Trợ lý AI là tùy chọn và tắt cho tới khi bạn bật.

## Thiết lập

![Trang Trợ lý AI trong phần cài đặt](../../../assets/screens/vi/settings-ai.webp)

Mở **Cài đặt → Trợ lý AI**, bật trợ lý và chọn dịch vụ:

- **Trên máy bạn:** Ollama hoặc LM Studio. Không có gì rời khỏi máy.
- **Bằng API key của bạn:** Claude, ChatGPT (OpenAI), Gemini, OpenRouter, hoặc dịch vụ bất kỳ có địa chỉ tương thích OpenAI. Key được lưu trong keychain của hệ điều hành.

Nhập địa chỉ, hoặc nhập key rồi bấm **Lưu key**. Sau đó bấm **Kiểm tra kết nối** và chọn model.

## Đặt câu hỏi

Mở chat bằng `Ctrl+Shift+I` (`⇧⌘I`).

![Khung chat với danh sách lệnh](../../../assets/screens/vi/ai-chat.webp)

Bên dưới ô tin nhắn, bạn chọn kết nối, model, và trợ lý có được chạy truy vấn hay không. Bạn còn chọn được schema khi tab đang mở có nhiều schema. Trong ô tin nhắn:

| Gõ | Để |
| --- | --- |
| `/` | Chọn lệnh, ví dụ giải thích truy vấn hoặc sửa lỗi gần nhất |
| `#` | Thêm một bảng |
| `@` | Thêm truy vấn hiện tại, lỗi gần nhất, kết quả hoặc cấu trúc của kết nối khác, hoặc chọn AI trả lời |

Mỗi khối SQL trong câu trả lời có nút để chạy hoặc đưa vào trình soạn thảo. Bạn có thể tìm và xuất kết quả ngay trong chat, hoặc mở thành tab.

## Truy vấn của trợ lý

Với PostgreSQL, MySQL và SQLite, trợ lý có thể xin chạy một câu `SELECT`. Mỗi câu đều chờ bạn cho phép. Bạn có thể cho một cuộc chat tự chạy mà không hỏi, chỉ áp dụng cho cuộc chat đó; kết nối Production luôn hỏi. Mỗi truy vấn gửi tối đa 200 dòng cho dịch vụ.

## Những gì được gửi đi

Dịch vụ trên internet nhận tin nhắn, SQL, tên bảng, tên cột và lỗi database. Dòng dữ liệu trong bảng chỉ được gửi khi bạn đính kèm kết quả hoặc cho phép một truy vấn. **Cài đặt → Trợ lý AI** có công tắc cho từng thứ mà chat được dùng.

Các cuộc chat được lưu trên máy này, không mã hóa, gồm cả những dòng mà trợ lý đã đọc.

## Gợi ý khi gõ

**Gợi ý SQL khi gõ** hiện chữ xám sau con trỏ, nhấn `Tab` để nhận. Tính năng này chạy offline, kể cả khi trợ lý tắt. Mặc định tính năng này tắt.
