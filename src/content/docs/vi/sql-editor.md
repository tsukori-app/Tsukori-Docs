---
title: "Trình soạn SQL"
description: "Viết, kiểm tra và chạy SQL."
---

Mở query console bằng `Ctrl+T` (`⌘T`). Console được lưu lại, và `Ctrl+Shift+T` (`⌘⇧T`) mở lại console vừa đóng.

## Chạy SQL

- `Ctrl+Enter` (`⌘↵`) chạy câu lệnh tại con trỏ.
- `Ctrl+Shift+Enter` (`⌘⇧↵`) chạy cả script.

### Tham số

Viết `:name` trong truy vấn, Tsukori sẽ hỏi giá trị khi bạn chạy.

```sql
SELECT * FROM orders WHERE customer_id = :customer;
```

### Lịch sử

Nhấn `Ctrl+Shift+H` (`⌘⇧H`) để tìm các truy vấn đã chạy, kể cả từ những lần mở ứng dụng trước.

## Gợi ý và định dạng

Gợi ý hiện ra khi bạn gõ và dựa trên schema của bạn. Nhấn `Ctrl+Space` (`⌃Space`) để tự mở, `Tab` hoặc `Enter` để chọn. `Shift+Alt+F` (`⌥⇧F`) định dạng script; đổi kiểu định dạng trong **Cài đặt**.

## Kiểm tra khóa bảng

Với PostgreSQL, Tsukori kiểm tra SQL để tìm các câu lệnh khóa bảng hoặc làm mất dữ liệu.

| Quy tắc | Phát hiện |
| --- | --- |
| PG001 | `CREATE INDEX` thiếu `CONCURRENTLY` |
| PG002 | `DROP INDEX` thiếu `CONCURRENTLY` |
| PG003 | `DELETE` thiếu `WHERE` |
| PG004 | `UPDATE` thiếu `WHERE` |
| PG005 | `ALTER COLUMN TYPE`, có thể phải ghi lại cả bảng |
| PG006 | `ADD COLUMN ... NOT NULL` không có giá trị mặc định |
| PG007 | `ADD COLUMN` có giá trị mặc định volatile |
| PG008 | `ADD CONSTRAINT` thiếu `NOT VALID` |
| PG009 | `TRUNCATE` và DDL gây mất dữ liệu |
| PG010 | `VACUUM FULL` |
| PG011 | `LOCK TABLE` viết trực tiếp |
| PG012 | `ALTER TABLE` trên Production thiếu `lock_timeout` |
