// ====== Web Serial + Chart.js (real-time) ======
const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');
const statusText = document.getElementById('statusText');
const statusDot = document.getElementById('statusDot');
const currentValueEl = document.getElementById('currentValue');
const chartCurrentValueEl = document.getElementById('chartCurrentValue');
const levelBar = document.getElementById('levelBar');
const warningBox = document.getElementById('warningBox');
const bodyEl = document.body;

const THRESHOLD = 100;

// ====== Telegram + Lưu lịch sử cảnh báo ======
// Bot Token & chat_id sẽ được dùng trực tiếp từ JS (không có backend).
// LƯU Ý: để bảo mật tốt hơn thì nên dùng backend, nhưng yêu cầu của bạn là chạy trực tiếp trên trình duyệt.
const TELEGRAM_BOT_TOKEN = '8656559371:AAHQ4PGZ3e9wrBuHBb5-rRw1qT8Oio160SY';
const TELEGRAM_CHAT_ID = '6318732293';

const WARNINGS_STORAGE_KEY = 'sound_warning_history_v1';

const clearWarningsBtn = document.getElementById('clearWarningsBtn');
const warningsTableBody = document.getElementById('warningsTableBody');

let warningsHistory = [];
try {
  const raw = localStorage.getItem(WARNINGS_STORAGE_KEY);
  if (raw) warningsHistory = JSON.parse(raw) || [];
} catch (_) {
  warningsHistory = [];
}

let isCurrentlyWarning = false;

function formatTime(d) {
  return d instanceof Date && !isNaN(d) ? d.toLocaleString() : '';
}

function renderWarningsTable() {
  if (!warningsHistory.length) {
    warningsTableBody.innerHTML = '<tr><td class="px-3 py-3 text-slate-500" colspan="2">Chưa có cảnh báo.</td></tr>';
    return;
  }

  warningsTableBody.innerHTML = warningsHistory
    .slice()
    .reverse()
    .map((w) => {
      return `
        <tr class="transition hover:bg-slate-50">
          <td class="px-3 py-3 text-slate-600">${w.timeLabel}</td>
          <td class="px-3 py-3 text-right font-black text-red-700">${w.soundLevel}</td>
        </tr>
      `;
    })
    .join('');
}

function setConnectionStatus(text, connected = false) {
  statusText.textContent = text;
  statusDot.classList.toggle('connected', connected);
}

function pushWarningHistory(soundLevel) {
  const now = new Date();
  const item = {
    time: now.toISOString(),
    timeLabel: formatTime(now),
    soundLevel: Number(soundLevel)
  };

  warningsHistory.push(item);

  // Giới hạn số lượng để không phình localStorage.
  if (warningsHistory.length > 200) {
    warningsHistory = warningsHistory.slice(warningsHistory.length - 200);
  }

  localStorage.setItem(WARNINGS_STORAGE_KEY, JSON.stringify(warningsHistory));
  renderWarningsTable();
}

clearWarningsBtn.addEventListener('click', () => {
  warningsHistory = [];
  localStorage.removeItem(WARNINGS_STORAGE_KEY);
  renderWarningsTable();
});

// Gửi Telegram khi vừa chuyển sang trạng thái cảnh báo (>100).
async function sendTelegramWarning(soundLevel) {
  const text = `CẢNH BÁO: QUÁ ỒN!\nThời gian: ${new Date().toLocaleString()}\nSound Level: ${Number(soundLevel).toFixed(0)}`;

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const payload = {
    chat_id: TELEGRAM_CHAT_ID,
    text
  };

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    const bodyText = await resp.text().catch(() => '');
    throw new Error(`Telegram sendMessage failed: ${resp.status} ${bodyText}`);
  }
}

// Chart.js config: giữ 20 điểm mới nhất.
const ctx = document.getElementById('soundChart');
const labels = Array.from({ length: 20 }, () => '');
const dataPoints = Array.from({ length: 20 }, () => null);

const soundChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels,
    datasets: [{
      label: 'Sound Level',
      data: dataPoints,
      borderColor: '#0f766e',
      backgroundColor: 'rgba(20, 184, 166, 0.14)',
      fill: true,
      tension: 0.35,
      pointRadius: 2.5,
      pointHoverRadius: 4,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const v = context.parsed.y;
            return ` ${Number.isFinite(v) ? v.toFixed(0) : '—'}`;
          }
        }
      }
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        beginAtZero: true,
        suggestedMax: 200,
      }
    }
  }
});

function setWarning(isWarning) {
  if (isWarning) {
    bodyEl.classList.add('warning-mode');
    warningBox.classList.remove('hidden');
    warningBox.classList.add('block');
    statusDot.classList.add('warning');
    if (levelBar) {
      levelBar.classList.remove('bg-teal-600');
      levelBar.classList.add('bg-red-600');
    }
  } else {
    bodyEl.classList.remove('warning-mode');
    warningBox.classList.add('hidden');
    warningBox.classList.remove('block');
    statusDot.classList.remove('warning');
    if (levelBar) {
      levelBar.classList.add('bg-teal-600');
      levelBar.classList.remove('bg-red-600');
    }
  }
}

function updateUI(value) {
  const displayValue = Number.isFinite(value) ? value.toFixed(0) : '—';
  currentValueEl.textContent = displayValue;
  chartCurrentValueEl.textContent = displayValue;

  if (levelBar) {
    const percent = Number.isFinite(value) ? Math.max(0, Math.min(100, (value / 200) * 100)) : 0;
    levelBar.style.width = `${percent}%`;
  }

  const isWarning = Number.isFinite(value) && value > THRESHOLD;

  // Nếu vừa chuyển sang trạng thái cảnh báo: lưu lịch sử + gửi Telegram.
  if (isWarning && !isCurrentlyWarning) {
    isCurrentlyWarning = true;
    pushWarningHistory(value);

    // Nếu âm thanh vẫn >100 liên tục thì không gửi thêm.
    // Chỉ gửi lại sau khi đã quay về <=100 rồi vượt ngưỡng lần nữa.
    sendTelegramWarning(value).catch((e) => {
      console.error('Telegram error:', e);
    });
  }

  if (!isWarning && isCurrentlyWarning) {
    isCurrentlyWarning = false;
  }

  setWarning(isWarning);

  const nowLabel = new Date().toLocaleTimeString();

  soundChart.data.labels.push(nowLabel);
  soundChart.data.datasets[0].data.push(value);

  if (soundChart.data.labels.length > 20) {
    soundChart.data.labels.shift();
    soundChart.data.datasets[0].data.shift();
  }

  soundChart.update();
}

function parseSoundLevel(line) {
  // Ví dụ dòng: "Sound_Level: 123" hoặc "Sound_Level: 123.4".
  const m = line.match(/Sound_Level\s*:\s*([-+]?\d+(?:\.\d+)?)/i);
  if (!m) return null;
  const v = Number(m[1]);
  return Number.isFinite(v) ? v : null;
}

let port = null;
let reader = null;
let keepReading = false;

async function connectSerial() {
  if (!('serial' in navigator)) {
    alert('Trình duyệt không hỗ trợ Web Serial API.');
    return;
  }

  try {
    connectBtn.disabled = true;
    disconnectBtn.disabled = false;
    setConnectionStatus('Đang kết nối...');

    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });

    setConnectionStatus('Đã kết nối', true);

    const textDecoder = new TextDecoderStream();
    const readableStreamClosed = port.readable.pipeTo(textDecoder.writable);

    reader = textDecoder.readable.getReader();
    keepReading = true;

    let buffer = '';

    while (keepReading) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += value;

      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop();

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) continue;

        const soundValue = parseSoundLevel(line);
        if (soundValue === null) continue;

        updateUI(soundValue);
      }
    }

    try { await readableStreamClosed; } catch (_) {}
  } catch (err) {
    console.error(err);
    setConnectionStatus('Kết nối thất bại');
    alert('Không thể kết nối Serial. Kiểm tra thiết bị và quyền truy cập Web Serial.');
  } finally {
    connectBtn.disabled = false;
    disconnectBtn.disabled = true;
  }
}

async function disconnectSerial() {
  keepReading = false;
  try {
    setConnectionStatus('Đang ngắt kết nối...', true);
    if (reader) {
      try { await reader.cancel(); } catch (_) {}
    }
    if (port) {
      try { await port.close(); } catch (_) {}
    }
  } finally {
    port = null;
    reader = null;
    setConnectionStatus('Chưa kết nối');
    disconnectBtn.disabled = true;
    connectBtn.disabled = false;
    setWarning(false);
  }
}

connectBtn.addEventListener('click', connectSerial);
disconnectBtn.addEventListener('click', disconnectSerial);

setWarning(false);
renderWarningsTable();
setConnectionStatus('Chưa kết nối');
if (window.lucide) {
  lucide.createIcons();
}
