import nodemailer from 'nodemailer';

const DEFAULT_FROM = 'noreply@addymize.in';

export async function sendOtpEmail({ to, otp, settings = {} }) {
  const fromEmail = (process.env.SMTP_FROM || DEFAULT_FROM).trim();
  const host = (process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const envUser = (process.env.SMTP_USER || '').trim();
  const envPass = (process.env.SMTP_PASS || '').trim();

  const settingsUser = String(settings.smtpEmail || '').trim();
  const settingsPass = String(settings.smtpAppPassword || '').trim();

  let transporter = null;

  if (host && envUser && envPass && !envPass.includes('your_')) {
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user: envUser, pass: envPass },
    });
  } else if (settingsUser && settingsPass) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: settingsUser, pass: settingsPass },
    });
  }

  if (!transporter) {
    return {
      sent: false,
      reason: 'SMTP credentials not configured yet (set SMTP_HOST/SMTP_USER/SMTP_PASS in server/.env or Gmail App Password in Admin Settings).',
    };
  }

  await transporter.sendMail({
    from: `"Addymize Admin" <${fromEmail}>`,
    to,
    subject: `Your Admin Password Reset OTP: ${otp}`,
    text: `Your Addymize Admin password reset OTP is ${otp}. This code expires in 10 minutes.`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#0f172a;padding:32px;color:#ffffff;">
        <div style="max-width:460px;margin:0 auto;background:#171717;border:1px solid #262626;border-radius:16px;padding:28px;">
          <h2 style="margin:0 0 8px;font-size:20px;color:#ffffff;">Reset Admin Password</h2>
          <p style="margin:0 0 20px;font-size:13px;color:#94a3b8;">Use this 6-digit OTP to reset your Addymize Admin password. It expires in 10 minutes.</p>
          <div style="background:#0a0a0a;border:1px solid #334155;border-radius:12px;padding:16px;text-align:center;letter-spacing:8px;font-size:28px;font-weight:800;color:#e2ff3d;">
            ${otp}
          </div>
          <p style="margin:20px 0 0;font-size:11px;color:#64748b;">Sent from ${fromEmail} · If you didn't request this, ignore this email.</p>
        </div>
      </div>
    `,
  });

  return { sent: true, from: fromEmail };
}
