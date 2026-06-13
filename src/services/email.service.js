const nodemailer = require('nodemailer');

// Create email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD || process.env.EMAIL_USER_PASSWORD,
  },
});

/**
 * Send registration email
 */
const sendRegistrationEmail = async (email, name) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Banking Ledger',
      html: `
        <h1>Welcome to Banking Ledger!</h1>
        <p>Hi ${name},</p>
        <p>Thank you for registering with Banking Ledger. Your account has been created successfully.</p>
        <p>You can now log in and start managing your accounts and transactions.</p>
        <p>Best regards,<br/>Banking Ledger Team</p>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Registration email sent:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending registration email:', error.message);
    // Don't throw - email failure shouldn't block registration
    return null;
  }
};

/**
 * Send transaction confirmation email
 */
const sendTransactionEmail = async (email, name, amount, toAccount) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Transaction Confirmation - Banking Ledger',
      html: `
        <h1>Transaction Completed</h1>
        <p>Hi ${name},</p>
        <p>Your transaction has been completed successfully.</p>
        <p><strong>Details:</strong></p>
        <ul>
          <li>Amount: $${amount}</li>
          <li>To Account: ${toAccount}</li>
          <li>Date: ${new Date().toLocaleString()}</li>
        </ul>
        <p>Thank you for using Banking Ledger!</p>
        <p>Best regards,<br/>Banking Ledger Team</p>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Transaction email sent:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending transaction email:', error.message);
    // Don't throw - email failure shouldn't block transaction
    return null;
  }
};

module.exports = {
  sendRegistrationEmail,
  sendTransactionEmail,
};
