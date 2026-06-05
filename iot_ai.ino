// --- Khai báo chân kết nối ---
const int soundPin = A0;   // Chân OUT của MAX4466
const int buzzerPin = 8;   // Chân Còi
const int greenLed = 6;    // Chân Đèn Xanh
const int redLed = 7;      // Chân Đèn Đỏ

// --- Cấu hình hệ thống ---
const int THRESHOLD = 100; // Ngưỡng báo động (đã đặt theo ý Đại ca)

void setup() {
  Serial.begin(9600);      // Bắt buộc: Giao tiếp với Web Serial
  
  pinMode(buzzerPin, OUTPUT);
  pinMode(greenLed, OUTPUT);
  pinMode(redLed, OUTPUT);
  
  // Trạng thái chờ khởi động
  digitalWrite(greenLed, HIGH);
  digitalWrite(redLed, LOW);
}

void loop() {
  // --- Lấy mẫu âm thanh trong 50ms (Peak-to-Peak) ---
  unsigned long startMillis = millis();
  int maxSignal = 0;
  int minSignal = 1023;

  while (millis() - startMillis < 50) {
    int sample = analogRead(soundPin);
    if (sample < 1024) {
      if (sample > maxSignal) maxSignal = sample;
      if (sample < minSignal) minSignal = sample;
    }
  }
  
  int peakToPeak = maxSignal - minSignal;

  // --- Gửi dữ liệu chuẩn format cho Web ---
  // Định dạng này khớp hoàn toàn với hàm parseSoundLevel trong index.html
  Serial.print("Sound_Level: ");
  Serial.println(peakToPeak);

  // --- Logic điều khiển tại biên (Edge Processing) ---
  if (peakToPeak >= THRESHOLD) {
    // Vi phạm: Quá 1000 -> Đèn đỏ, Còi hú
    digitalWrite(redLed, HIGH);
    digitalWrite(greenLed, LOW);
    tone(buzzerPin, 1000); 
  } else {
    // An toàn: Dưới 1000 -> Đèn xanh, Tắt còi
    digitalWrite(redLed, LOW);
    digitalWrite(greenLed, HIGH);
    noTone(buzzerPin);
  }

  // Tốc độ lặp ổn định
  delay(50);
}