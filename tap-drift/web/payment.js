// Thanh toán tiền cọc lịch khám qua cổng VNPay: tạo URL thanh toán và chuyển bệnh nhân sang trang VNPay
export function depositUrl(appointmentCode, amount) {
  const params = new URLSearchParams({ vnp_Amount: amount * 100, vnp_TxnRef: appointmentCode, vnp_OrderInfo: 'Dat coc lich kham ' + appointmentCode });
  return 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?' + params;
}
