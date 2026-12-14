const nodemailer = require('nodemailer');
const { readMailerConfig } = require('./mailSettings');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function subjectName(value) {
  return String(value || 'Someone').replace(/[\r\n]/g, ' ').slice(0, 80);
}

function layout(title, body) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <div style="background:#0F5C4C;color:#fff;padding:20px;">
        <h2 style="margin:0;">${title}</h2>
      </div>
      <div style="padding:24px;background:#f7f9f8;">
        ${body}
      </div>
    </div>
  `;
}

async function mailer() {
  const settings = await readMailerConfig();
  const fromEmail = settings.fromEmail || settings.username;
  const fromName = String(settings.fromName || 'UGTA Foundation').replace(/"/g, '');
  const ready = Boolean(settings.host && settings.username && settings.password);
  return {
    transporter: ready
      ? nodemailer.createTransport({
          host: settings.host,
          port: settings.port,
          secure: settings.secure,
          auth: {
            user: settings.username,
            pass: settings.password,
          },
        })
      : null,
    from: fromEmail ? `"${fromName}" <${fromEmail}>` : fromName,
  };
}

function recipientList(recipients) {
  const list = (Array.isArray(recipients) ? recipients : [])
    .map((item) => String(item || '').trim())
    .filter(Boolean);
  return list.length ? list : ['info@ugtafoundation.org'];
}

async function deliver(active, message) {
  if (!active.transporter) {
    console.log('[mail] SMTP is not configured in Settings — message not sent');
    console.log({ to: message.to, subject: message.subject });
    return { success: true, mocked: true };
  }
  const result = await active.transporter.sendMail({
    from: active.from,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    html: message.html,
    text: message.text,
  });
  return { success: true, messageId: result.messageId };
}

async function sendContactEmail(formData, recipients) {
  const { name, email, phone, organisation, message, ipAddress } = formData;
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone || 'Not provided'),
    organisation: escapeHtml(organisation || 'Not provided'),
    message: escapeHtml(message).replace(/\n/g, '<br>'),
    ip: escapeHtml(ipAddress || 'Not available'),
  };
  const submitted = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const active = await mailer();
  const notifyEmails = recipientList(recipients);

  const admin = await deliver(active, {
    to: notifyEmails,
    replyTo: email,
    subject: `UGTA Foundation enquiry from ${subjectName(name)}`,
    html: layout(
      'New UGTA Foundation enquiry',
      `<p><strong>Name:</strong> ${safe.name}</p>
       <p><strong>Email:</strong> ${safe.email}</p>
       <p><strong>Phone:</strong> ${safe.phone}</p>
       <p><strong>Organisation:</strong> ${safe.organisation}</p>
       <p><strong>Message:</strong></p>
       <div style="background:#fff;padding:16px;border-left:4px solid #E8910F;">${safe.message}</div>
       <p style="margin-top:16px;color:#666;font-size:12px;">Submitted: ${escapeHtml(submitted)}<br/>IP: ${safe.ip}</p>`
    ),
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nOrganisation: ${organisation || 'N/A'}\n\n${message}`,
  });

  const visitor = await deliver(active, {
    to: email,
    replyTo: notifyEmails[0],
    subject: 'We received your message — UGTA Foundation',
    html: layout(
      'Thank you for writing to us',
      `<p>Dear ${safe.name},</p>
       <p>We have received your message and will reply to you at this email address.</p>
       <div style="background:#fff;padding:16px;border-left:4px solid #E8910F;">${safe.message}</div>
       <p style="margin-top:16px;">UGTA Foundation</p>`
    ),
    text: `Dear ${name},\n\nWe have received your message and will reply to you at this email address.\n\n${message}\n\nUGTA Foundation`,
  });

  return { success: true, admin, visitor };
}

async function sendDonationEmail(formData, recipients) {
  const amount = Number(formData.amount).toLocaleString('en-IN');
  const safe = {
    amount: escapeHtml(amount),
    name: escapeHtml(formData.name),
    email: escapeHtml(formData.email),
    phone: escapeHtml(formData.phone),
    dob: escapeHtml(formData.dob || 'Not provided'),
    pan: escapeHtml(formData.pan || 'Not provided'),
    state: escapeHtml(formData.state),
    city: escapeHtml(formData.city),
    address: escapeHtml(formData.address),
    pincode: escapeHtml(formData.pincode),
  };
  const submitted = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const active = await mailer();
  const notifyEmails = recipientList(recipients);

  const admin = await deliver(active, {
    to: notifyEmails,
    replyTo: formData.email,
    subject: `UGTA contribution request from ${subjectName(formData.name)} — ₹${amount}`,
    html: layout(
      'New UGTA contribution request',
      `<p><strong>Amount:</strong> ₹${safe.amount}</p>
       <p><strong>Name:</strong> ${safe.name}</p>
       <p><strong>Email:</strong> ${safe.email}</p>
       <p><strong>Mobile:</strong> ${safe.phone}</p>
       <p><strong>Date of birth:</strong> ${safe.dob}</p>
       <p><strong>PAN:</strong> ${safe.pan}</p>
       <p><strong>Address:</strong> ${safe.address}, ${safe.city}, ${safe.state} ${safe.pincode}, India</p>
       <p style="margin-top:16px;color:#666;font-size:12px;">Submitted: ${escapeHtml(submitted)}</p>`
    ),
    text: `Amount: ₹${amount}\nName: ${formData.name}\nEmail: ${formData.email}\nMobile: ${formData.phone}\nDOB: ${formData.dob || 'N/A'}\nPAN: ${formData.pan || 'N/A'}\nAddress: ${formData.address}, ${formData.city}, ${formData.state} ${formData.pincode}, India`,
  });

  const visitor = await deliver(active, {
    to: formData.email,
    replyTo: notifyEmails[0],
    subject: 'We received your contribution details — UGTA Foundation',
    html: layout(
      'Thank you for your support',
      `<p>Dear ${safe.name},</p>
       <p>We have received your contribution details for <strong>₹${safe.amount}</strong>. Our team will write to you to confirm how to complete the payment. This form does not charge a card.</p>
       <p style="margin-top:16px;">UGTA Foundation</p>`
    ),
    text: `Dear ${formData.name},\n\nWe have received your contribution details for ₹${amount}. Our team will write to you to confirm how to complete the payment. This form does not charge a card.\n\nUGTA Foundation`,
  });

  return { success: true, admin, visitor };
}

module.exports = { sendContactEmail, sendDonationEmail, escapeHtml };
