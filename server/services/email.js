const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendContactEmail(formData) {
  const {
    name,
    email,
    phone,
    organisation,
    message,
    ipAddress,
  } = formData;

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone || 'Not provided'),
    organisation: escapeHtml(organisation || 'Not provided'),
    message: escapeHtml(message).replace(/\n/g, '<br>'),
    ip: escapeHtml(ipAddress || 'Not available'),
  };

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <div style="background:#0F5C4C;color:#fff;padding:20px;">
        <h2 style="margin:0;">New UGTA Foundation enquiry</h2>
      </div>
      <div style="padding:24px;background:#f7f9f8;">
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Phone:</strong> ${safe.phone}</p>
        <p><strong>Organisation:</strong> ${safe.organisation}</p>
        <p><strong>Message:</strong></p>
        <div style="background:#fff;padding:16px;border-left:4px solid #E8910F;">${safe.message}</div>
        <p style="margin-top:16px;color:#666;font-size:12px;">
          Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}<br/>
          IP: ${safe.ip}
        </p>
      </div>
    </div>
  `;

  const transporter = createTransporter();
  if (!transporter) {
    console.log('[contact] SMTP not configured — logging enquiry only');
    console.log({ name, email, phone, organisation, message });
    return { success: true, mocked: true };
  }

  const result = await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_FORM_EMAIL || process.env.SMTP_USER,
    replyTo: email,
    subject: `UGTA Foundation enquiry from ${String(name).replace(/[\r\n]/g, ' ').slice(0, 80)}`,
    html,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nOrganisation: ${organisation || 'N/A'}\n\n${message}`,
  });

  return { success: true, messageId: result.messageId };
}

async function sendDonationEmail(formData) {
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

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <div style="background:#0F5C4C;color:#fff;padding:20px;">
        <h2 style="margin:0;">New UGTA contribution request</h2>
      </div>
      <div style="padding:24px;background:#f7f9f8;">
        <p><strong>Amount:</strong> ₹${safe.amount}</p>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Mobile:</strong> ${safe.phone}</p>
        <p><strong>Date of birth:</strong> ${safe.dob}</p>
        <p><strong>PAN:</strong> ${safe.pan}</p>
        <p><strong>Address:</strong> ${safe.address}, ${safe.city}, ${safe.state} ${safe.pincode}, India</p>
        <p style="margin-top:16px;color:#666;font-size:12px;">
          Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
        </p>
      </div>
    </div>
  `;

  const transporter = createTransporter();
  if (!transporter) {
    console.log('[donation] SMTP not configured — contribution saved without email');
    console.log({ name: formData.name, email: formData.email, amount: formData.amount });
    return { success: true, mocked: true };
  }

  const result = await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_FORM_EMAIL || process.env.SMTP_USER,
    replyTo: formData.email,
    subject: `UGTA contribution request from ${String(formData.name).replace(/[\r\n]/g, ' ').slice(0, 80)} — ₹${amount}`,
    html,
    text: `Amount: ₹${amount}\nName: ${formData.name}\nEmail: ${formData.email}\nMobile: ${formData.phone}\nDOB: ${formData.dob || 'N/A'}\nPAN: ${formData.pan || 'N/A'}\nAddress: ${formData.address}, ${formData.city}, ${formData.state} ${formData.pincode}, India`,
  });

  return { success: true, messageId: result.messageId };
}

module.exports = { sendContactEmail, sendDonationEmail, escapeHtml };
