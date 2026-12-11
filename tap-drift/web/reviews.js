// Đánh giá nha sĩ sau buổi khám: chấm sao, viết nhận xét và xem điểm trung bình của từng nha sĩ
const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
export function addReview(dentistId, stars, comment) {
  if (stars < 1 || stars > 5) throw new Error('Số sao từ 1 đến 5');
  reviews.push({ dentistId, stars, comment, at: new Date().toISOString() });
  localStorage.setItem('reviews', JSON.stringify(reviews));
}
export function averageStars(dentistId) {
  const mine = reviews.filter(r => r.dentistId === dentistId);
  return mine.length ? mine.reduce((s, r) => s + r.stars, 0) / mine.length : null;
}
