// Màn hình đặt lịch khám: gửi form tới API đặt lịch, báo thành công kèm mã lịch hẹn
document.getElementById('booking').addEventListener('submit', async e => {
  e.preventDefault();
  const body = Object.fromEntries(new FormData(e.target));
  const res = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  document.getElementById('result').textContent = res.ok
    ? `Đặt lịch thành công! Mã lịch hẹn của bạn: ${data.code}`
    : `Không đặt được lịch: ${data.error}`;
});
