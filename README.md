<h2 align="center">
<a href="https://dainam.edu.vn/vi/khoa-cong-nghe-thong-tin">
🎓 Faculty of Information Technology (DaiNam University)
</a>
</h2>

<h1 align="center">
🔊  VI XỬ LÝ THÔNG MINH 
</h1>

<div align="center">

<img width="180" src="https://github.com/user-attachments/assets/77fe0fd1-2e55-4032-be3c-b1a705a1b574"/>

<br><br>

![Arduino](https://img.shields.io/badge/Arduino-UNO-blue?style=for-the-badge&logo=arduino)
![Web Serial API](https://img.shields.io/badge/Web_Serial-API-orange?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-Bridge-yellow?style=for-the-badge&logo=python)
![Telegram](https://img.shields.io/badge/Telegram-Bot-blue?style=for-the-badge&logo=telegram)
![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)

</div>

---

# 📖 1. Giới thiệu đề tài

**Hệ Thống Vi Xử Lý Thông Minh Giám Sát Và Cảnh Báo Tiếng Ồn** là dự án ứng dụng công nghệ thành phố thông minh nhằm giám sát liên tục cường độ âm thanh môi trường tại các khu vực cần không gian yên tĩnh như văn phòng, bệnh viện, trường học.

Hệ thống sử dụng cảm biến âm thanh chuyên dụng MAX4466 kết hợp lõi vi xử lý Arduino UNO để thực hiện tính toán biên độ đỉnh-đỉnh (Peak-to-Peak) của sóng âm tại biên (Edge Processing). Khi phát hiện cường độ âm thanh vượt ngưỡng chốt 1000, thuật toán Edge AI cục bộ lập tức kích hoạt còi báo động, chuyển trạng thái đèn LED, đồng thời đồng bộ dòng dữ liệu thời gian thực lên Dashboard máy tính qua Web Serial API và tự động gửi tin nhắn cảnh báo đính kèm nhãn thời gian thực tới điện thoại người dùng qua Telegram Bot thông qua một cầu nối Python Bridge thông minh.

### 🎯 Mục tiêu đề tài

* Xây dựng hệ thống đo đạc và cảnh báo tiếng ồn chi phí thấp, độ nhạy cao.
* Ứng dụng giải thuật Edge AI cơ bản xử lý lọc nhiễu sóng âm ngay tại vi điều khiển.
* Hiển thị đồ thị biến thiên âm thanh thời gian thực không qua Server trung gian.
* Tự động hóa quy trình phát hiện vi phạm và gửi cảnh báo đẩy từ xa.
* Nâng cao kỹ năng lập trình nhúng C++, script điều phối Python và giao tiếp nối tiếp cấp thấp.

---

# 🔍 2. Chức năng hệ thống

* ✅ Lấy mẫu tín hiệu âm thanh tốc độ cao (cửa sổ quét 50ms).
* ✅ Loại bỏ sai số nhiễu một chiều (DC offset) bằng thuật toán Peak-to-Peak.
* ✅ Tự động phát hiện âm thanh vượt ngưỡng an toàn bằng logic xử lý tại biên.
* ✅ Kích hoạt còi hú báo động và chuyển đổi hệ thống LED chỉ thị tức thời.
* ✅ Bắt dòng dữ liệu cổng COM vẽ đồ thị trực quan trên Web Dashboard.
* ✅ Python Bridge tự động đồng bộ và gán nhãn ngày/giờ của hệ điều hành máy tính.
* ✅ Gửi tin nhắn cảnh báo định dạng động chứa chỉ số thực tế qua Telegram Bot.
* ✅ Khóa luồng chống trùng lặp, chống spam nghẽn tin nhắn khi tiếng ồn kéo dài.

---

# ✨ 3. Tính năng nổi bật

## 🟢 Giám sát môi trường

* Theo dõi liên tục cường độ tạp âm âm thanh 24/7.
* Đo đạc chính xác biên độ sóng âm miền thời gian.
* Cách ly nhiễu nguồn hiệu quả nhờ thiết kế phần cứng tối ưu.
* Cập nhật trạng thái liên tục với độ trễ dưới 100ms.

## 🔴 Hệ thống báo động tại biên (Edge AI)

* Tự đưa ra quyết định cảnh báo cục bộ không phụ thuộc mạng Internet.
* Buzzer phát âm thanh tần số cao cảnh báo không gian tại chỗ.
* Hệ thống LED Xanh/Đỏ chuyển đổi trạng thái trực quan.
* Dễ dàng tinh chỉnh độ nhạy cảm biến bằng biến trở cơ học.

## 🟡 Kết nối đồng bộ đa nền tảng

* Truyền dữ liệu trực tiếp lên trình duyệt bằng Web Serial API.
* Không cần cài đặt phần mềm bên thứ ba hay driver trung gian phức tạp.
* Kết nối trực tiếp máy tính với Telegram Cloud qua phương thức HTTPS Request.
* Nhận thông báo đẩy khẩn cấp dù ở bất kỳ đâu thông qua ứng dụng Telegram di động.

## 🔵 Quản lý dữ liệu tối giản

* Đóng gói dữ liệu chuỗi chuẩn hóa dễ phân tách (`Sound_Level: [Giá_trị]`).
* Đồng bộ nhãn thời gian hệ thống máy tính chính xác từng giây.
* Kiến trúc phân tầng rõ ràng, giảm tải tối đa băng thông đường truyền.
* Tiết kiệm chi phí vận hành do không sử dụng Server phần cứng trả phí.

---

# ⚙️ 4. Công nghệ sử dụng

| Thành phần | Công nghệ sử dụng |
|------------|------------------|
| Vi điều khiển trung tâm | Arduino UNO (Chip ATmega328P) |
| Cảm biến đầu vào | Module Microphone Amplifier MAX4466 |
| Cơ cấu chấp hành | Active Buzzer 5V, Hệ thống LED Xanh/Đỏ |
| Bộ điều phối trung gian | Python 3.x (Thư viện `pyserial`, `telepot`) |
| Giao diện Dashboard | HTML5, CSS3, JavaScript (Web Serial API) |
| Hạ tầng cảnh báo Cloud | Telegram Bot API (HTTPS requests) |
| Phương thức giao tiếp | UART Nối tiếp (Serial Bus - Cáp USB Type-B) |
| Quản lý mã nguồn | GitHub |

---

# 📂 5. Cấu trúc dự án

```bash
giamsattiengon_edgeai/
│
├── arduino/
│   └── sound_monitoring_edgeai.ino
│
├── desktop_bridge/
│   └── python_bridge.py
│
├── dashboard/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── requirements.txt
└── README.md
