const nodemailer = require("nodemailer");
const sendMail = async (options) => {

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: 465, // SMTP port for secure connections
        secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });
 if (!transporter) {
      console.warn(`Email to ${options.email} not sent: Email service not configured`);
      return false;
    }

    transporter.verify((error) => {
      if (error) {
        console.error('Email service error:', error);
      } else {
        console.log('Email service is ready to send messages');
      }
    });

    try {
        const info = await transporter.sendMail({
            from: `"The Curve Africa" <${process.env.SMTP_USER}>`, // sender address
            to: options.email, // list of recipients
            subject: options.subject, // subject line
            // text: "Hello world?", // plain text body
            html: options.html, // HTML body
        });
        console.log("Message sent: %s", info.messageId);
        console.log("Message sent to: %s", options.email);
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}

module.exports = sendMail