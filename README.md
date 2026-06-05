# IOT Sound Monitor

Ứng dụng web giám sát cảm biến âm thanh qua Web Serial API.

## Cấu trúc

- `index.html`: giao diện chính của dashboard.
- `assets/css/style.css`: style riêng cho giao diện.
- `assets/js/app.js`: xử lý Serial, biểu đồ, lưu lịch sử và gửi Telegram.

## Chạy thử

Mở `index.html` bằng Chrome hoặc Edge, sau đó bấm `Kết nối Serial` để chọn cổng Arduino.

Arduino cần gửi dữ liệu theo dạng:

```txt
Sound_Level: 123
```
