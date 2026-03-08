import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true', 
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

transporter.verify()
.then(() => {
    console.log('SMTP connection successful');
})
.catch((err: unknown) => {
    console.error('SMTP connection failed:', err);
});

export async function sendEmail(to: string, subject: string, html: string, text: string) {
  try {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject,
        html,
        text,
    });
    console.log(`Email sent to ${to}`);
    } catch (error) {
        console.error(`Failed to send email to ${to}:`, error);
    }
}

