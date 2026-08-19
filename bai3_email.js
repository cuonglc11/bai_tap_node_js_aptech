require('dotenv').config();
const nodemailer = require('nodemailer');

const sendEmail = async () => {
  try {
    // 1. Tạo transporter sử dụng SMTP của Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD // Sử dụng App Password, không sử dụng mật khẩu thật
      }
    });

    // 2. Thiết lập nội dung email
    const mailOptions = {
      from: `"NodeJS App" <${process.env.EMAIL_USER}>`,
      to: 'recipient@example.com', // Thay bằng email người nhận
      subject: 'Test Email từ bài tập Node.js',
      text: 'Xin chào, đây là email test gửi từ ứng dụng Node.js sử dụng Nodemailer!',
      html: '<h3>Xin chào,</h3><p>Đây là email test gửi từ ứng dụng Node.js sử dụng <b>Nodemailer</b>!</p>'
    };

    // 3. Thực hiện gửi email
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Gửi email thành công!');
    console.log('Message ID:', info.messageId);
  } catch (error) {
    // 4. Xử lý lỗi
    console.error('❌ Lỗi khi gửi email:', error.message);
  }
};

sendEmail();
