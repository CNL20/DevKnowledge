// Gắn API đặt lịch vào server: app.use('/api/appointments', require('./appointments'))
module.exports = app => app.use('/api/appointments', require('./appointments'));
