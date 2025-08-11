import nodemailer from "nodemailer";

// Validate environment variables
const validateEmailConfig = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error(
      "Email configuration missing. Please set EMAIL_USER and EMAIL_PASS environment variables."
    );
  }
};

// Create transporter with better configuration
const createTransporter = () => {
  validateEmailConfig();

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    secure: true, // Use SSL
    port: 465, // Gmail SMTP port
    tls: {
      rejectUnauthorized: false, // For development
    },
  });
};

export const sendEnrollmentEmail = async (
  userEmail: string,
  userName: string,
  courseName: string
) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Welcome to ${courseName}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">🎉 Welcome to ${courseName}!</h2>
          <p>Hi ${userName},</p>
          <p>Congratulations! You have successfully enrolled in <strong>${courseName}</strong>.</p>
          <p>You can now access your course materials and start learning at your own pace.</p>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">What's next?</h3>
            <ul>
              <li>Complete the course modules</li>
              <li>Track your progress</li>
              <li>Earn your certificate</li>
            </ul>
          </div>
          <p>Happy learning!</p>
          <p>Best regards,<br>The LearnHub Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Enrollment email sent successfully");
  } catch (error) {
    console.error("Error sending enrollment email:", error);
    throw error;
  }
};

export const sendReminderEmail = async (
  userEmail: string,
  userName: string
) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: "⏰ Time to Study! - LearnHub Reminder",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">⏰ Study Time!</h2>
          <p>Hi ${userName},</p>
          <p>It's time for your daily study session! 📚</p>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Ready to learn?</h3>
            <ul>
              <li>Check your enrolled courses</li>
              <li>Continue where you left off</li>
              <li>Track your progress</li>
              <li>Complete today's learning goals</li>
            </ul>
          </div>
          <p>Consistency is key to success. Keep up the great work!</p>
          <p>Best regards,<br>The LearnHub Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Reminder email sent successfully");
  } catch (error) {
    console.error("Error sending reminder email:", error);
    throw error;
  }
};
