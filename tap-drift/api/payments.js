// API thanh toán online: POST /api/payments tạo giao dịch thanh toán phí khám qua MoMo và gửi SMS biên lai
const express = require('express');
const router = express.Router();
const payments = [];
router.post('/', async (req, res) => {
  const { appointmentCode, amount, phone } = req.body || {};
  const payment = { id: payments.length + 1, appointmentCode, amount, status: 'pending', provider: 'momo' };
  payments.push(payment);
  const payUrl = 'https://test-payment.momo.vn/v2/gateway/pay?orderId=' + payment.id + '&amount=' + amount;
  await fetch('https://sms.example.vn/send', { method: 'POST', body: JSON.stringify({ to: phone, text: 'Bien lai thanh toan ' + appointmentCode }) });
  res.status(201).json({ paymentId: payment.id, payUrl });
});
router.post('/momo-callback', (req, res) => {
  const p = payments.find(x => x.id === Number(req.body.orderId));
  if (p) p.status = req.body.resultCode === 0 ? 'paid' : 'failed';
  res.sendStatus(204);
});
module.exports = router;
