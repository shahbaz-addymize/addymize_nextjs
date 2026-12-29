import nodemailer from 'nodemailer';

const DEFAULT_FROM = 'noreply@addymize.in';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildTransporter(settings = {}) {
  const customFrom = String(settings.smtpFrom || '').trim();
  const envFrom = (process.env.SMTP_FROM || '').trim();
  const fromEmail = customFrom || envFrom || DEFAULT_FROM;

  const envHost = (process.env.SMTP_HOST || '').trim();
  const envPort = Number(process.env.SMTP_PORT || 465);
  const envUser = (process.env.SMTP_USER || '').trim();
  const envPass = (process.env.SMTP_PASS || '').trim();

  const settingsHost = String(settings.smtpHost || '').trim();
  const settingsPort = Number(settings.smtpPort || 465);
  const settingsUser = String(settings.smtpEmail || '').trim();
  const settingsPass = String(settings.smtpAppPassword || '').replace(/\s+/g, '');

  // Priority 1: Admin Settings custom SMTP (Hostinger / Zoho / Gmail / custom)
  if (settingsHost && settingsUser && settingsPass) {
    return {
      fromEmail: customFrom || settingsUser,
      transporter: nodemailer.createTransport({
        host: settingsHost,
        port: settingsPort || 465,
        secure: (settingsPort || 465) === 465,
        auth: { user: settingsUser, pass: settingsPass },
      }),
    };
  }

  // Priority 2: Server environment SMTP_* (when real password is set)
  if (envHost && envUser && envPass && !envPass.includes('your_')) {
    return {
      fromEmail: fromEmail || envUser,
      transporter: nodemailer.createTransport({
        host: envHost,
        port: envPort,
        secure: envPort === 465,
        auth: { user: envUser, pass: envPass },
      }),
    };
  }

  // Priority 3: Admin Settings Gmail App Password
  if (settingsUser && settingsPass) {
    return {
      fromEmail: customFrom || settingsUser,
      transporter: nodemailer.createTransport({
        service: 'gmail',
        auth: { user: settingsUser, pass: settingsPass },
      }),
    };
  }

  return { transporter: null, fromEmail };
}

export async function sendOtpEmail({ to, otp, settings = {} }) {
  const { transporter, fromEmail } = buildTransporter(settings);

  if (!transporter) {
    return {
      sent: false,
      reason: 'SMTP credentials not configured (add Sender Host/Email/Password in Admin Settings or SMTP_* in Vercel Backend Environment Variables).',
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
            ${escapeHtml(otp)}
          </div>
          <p style="margin:20px 0 0;font-size:11px;color:#64748b;">Sent from ${escapeHtml(fromEmail)} · If you didn't request this, ignore this email.</p>
        </div>
      </div>
    `,
  });

  return { sent: true, from: fromEmail };
}

export async function sendLeadEmail({ lead, settings = {} }) {
  if (!settings?.leadNotifyEnabled) {
    return { sent: false, reason: 'Lead notifications disabled.' };
  }

  const recipients = String(settings.leadNotifyToEmail || settings.smtpEmail || process.env.SMTP_USER || '')
    .split(/[\s,;]+/)
    .map((e) => e.trim())
    .filter((e) => e.includes('@'));

  if (!recipients.length) {
    return { sent: false, reason: 'No lead recipient email configured.' };
  }

  const { transporter, fromEmail } = buildTransporter(settings);
  if (!transporter) {
    return { sent: false, reason: 'SMTP credentials not configured.' };
  }

  await transporter.sendMail({
    from: `"Addymize Website" <${fromEmail}>`,
    to: recipients.join(', '),
    replyTo: lead.email || undefined,
    subject: `New Lead: ${lead.name} (${lead.interest || 'Website Inquiry'})`,
    text: [
      `New Lead Received (${lead.id})`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || '-'}`,
      `Interest: ${lead.interest || '-'}`,
      `Message: ${lead.message || '-'}`,
      `Time: ${lead.created_at}`,
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#f1f5f9;padding:24px;">
        <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
          <div style="background:#0f172a;color:#ffffff;padding:18px 24px;">
            <h2 style="margin:0;font-size:18px;">New Website Lead</h2>
            <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Lead ID: ${escapeHtml(lead.id)} · ${escapeHtml(lead.created_at)}</p>
          </div>
          <div style="padding:22px 24px;color:#0f172a;font-size:14px;line-height:1.6;">
            <p style="margin:0 0 8px;"><strong>Name:</strong> ${escapeHtml(lead.name)}</p>
            <p style="margin:0 0 8px;"><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
            <p style="margin:0 0 8px;"><strong>Phone:</strong> ${escapeHtml(lead.phone || '-')}</p>
            <p style="margin:0 0 8px;"><strong>Service / Product:</strong> ${escapeHtml(lead.interest || '-')}</p>
            <p style="margin:0;"><strong>Message:</strong><br/>${escapeHtml(lead.message || '-')}</p>
          </div>
        </div>
      </div>
    `,
  });

  return { sent: true, to: recipients };
}

export async function sendPaymentEmail({ payment, settings = {} }) {
  if (settings?.paymentNotifyEnabled === false) {
    return { sent: false, reason: 'Payment notifications disabled.' };
  }

  const recipients = String(
    settings.paymentNotifyToEmail ||
      settings.leadNotifyToEmail ||
      settings.smtpEmail ||
      process.env.SMTP_USER ||
      ''
  )
    .split(/[\s,;]+/)
    .map((e) => e.trim())
    .filter((e) => e.includes('@'));

  if (!recipients.length) {
    return { sent: false, reason: 'No payment recipient email configured.' };
  }

  const { transporter, fromEmail } = buildTransporter(settings);
  if (!transporter) {
    return { sent: false, reason: 'SMTP credentials not configured.' };
  }

  const amountStr = Number(payment.amount_inr || payment.amount || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
  });

  await transporter.sendMail({
    from: `"Addymize Payments" <${fromEmail}>`,
    to: recipients.join(', '),
    replyTo: payment.email || undefined,
    subject: `Payment Received: ₹${amountStr} — ${payment.name || 'Client'}`,
    text: [
      `New Payment Received`,
      `Amount: INR ${amountStr}`,
      `Status: ${payment.status || 'paid'}`,
      `Name: ${payment.name || '-'}`,
      `Email: ${payment.email || '-'}`,
      `Phone: ${payment.phone || '-'}`,
      `Payment ID: ${payment.payment_id || '-'}`,
      `Order ID: ${payment.order_id || '-'}`,
      `Note: ${payment.note || '-'}`,
      `Time: ${payment.created_at || '-'}`,
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#f1f5f9;padding:24px;">
        <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
          <div style="background:#065f46;color:#ffffff;padding:18px 24px;">
            <h2 style="margin:0;font-size:18px;">Payment Received — ₹${escapeHtml(amountStr)}</h2>
            <p style="margin:4px 0 0;font-size:12px;color:#d1fae5;">Status: ${escapeHtml(String(payment.status || 'paid').toUpperCase())} · ${escapeHtml(payment.created_at || '')}</p>
          </div>
          <div style="padding:22px 24px;color:#0f172a;font-size:14px;line-height:1.6;">
            <p style="margin:0 0 8px;"><strong>Client Name:</strong> ${escapeHtml(payment.name || '-')}</p>
            <p style="margin:0 0 8px;"><strong>Email:</strong> ${escapeHtml(payment.email || '-')}</p>
            <p style="margin:0 0 8px;"><strong>Phone:</strong> ${escapeHtml(payment.phone || '-')}</p>
            <p style="margin:0 0 8px;"><strong>Payment ID:</strong> ${escapeHtml(payment.payment_id || '-')}</p>
            <p style="margin:0 0 8px;"><strong>Order ID:</strong> ${escapeHtml(payment.order_id || '-')}</p>
            <p style="margin:0;"><strong>Purpose / Note:</strong> ${escapeHtml(payment.note || '-')}</p>
          </div>
        </div>
      </div>
    `,
  });

  return { sent: true, to: recipients };
}
