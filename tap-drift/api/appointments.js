// API đặt lịch khám
// POST /api/appointments { fullName, phone, dentistId, date, time } -> { code }
// Kiểm tra khung giờ còn trống rồi mới lưu lịch hẹn.
const express = require('express');
const { dentists, workingHours, appointments } = require('./data');
const router = express.Router();

router.post('/', (req, res) => {
  const { fullName, phone, dentistId, date, time } = req.body || {};
  if (!fullName || !/^0\d{9}$/.test(phone || '')) return res.status(400).json({ error: 'Cần họ tên và số điện thoại 10 số' });
  if (!dentists.some(d => d.id === Number(dentistId))) return res.status(404).json({ error: 'Không tìm thấy nha sĩ' });
  if (!workingHours.includes(time)) return res.status(400).json({ error: 'Khung giờ không nằm trong giờ làm việc' });
  const taken = appointments.some(a => a.dentistId === Number(dentistId) && a.date === date && a.time === time);
  if (taken) return res.status(409).json({ error: 'Khung giờ này vừa có người đặt' });
  const code = 'SM' + String(appointments.length + 1).padStart(4, '0');
  appointments.push({ code, dentistId: Number(dentistId), date, time, fullName, phone });
  res.status(201).json({ code });
});

module.exports = router;
