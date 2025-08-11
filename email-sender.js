const nodemailer = require('nodemailer');

// Setup transporter with your email service credentials
// Replace placeholders with your actual data and DO NOT share publicly
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your.email@gmail.com',
    pass: 'your-email-password-or-app-password',
  },
});

const mailOptions = {
  from: 'your.email@gmail.com',
  to: 'your.email@gmail.com',
  subject: 'Test Email from Node.js',
  text: 'Hello! This is a test email sent from Node.js',
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error:', error);
  }
  console.log('Email sent:', info.response);
});
