const { MailSetting } = require('../models');

function fail(message) {
  const error = new Error(message);
  error.status = 400;
  throw error;
}

function text(value, max, label) {
  const cleaned = String(value ?? '').replace(/[\r\n]/g, ' ').trim();
  if (/[<>]/.test(cleaned)) fail(`${label} cannot include HTML`);
  if (cleaned.length > max) fail(`${label} is too long`);
  return cleaned;
}

function emailValue(value, label, required) {
  const cleaned = text(value, 255, label).toLowerCase();
  if (!cleaned) {
    if (required) fail(`${label} is required`);
    return '';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) fail(`${label} must be a valid email`);
  return cleaned;
}

function present(row) {
  return {
    host: row.host || '',
    port: Number(row.port) || 587,
    secure: Boolean(row.secure),
    username: row.username || '',
    passwordSet: Boolean(row.password),
    fromName: row.from_name || 'UGTA Foundation',
    fromEmail: row.from_email || '',
  };
}

async function ensureSettings() {
  const existing = await MailSetting.findOne({ order: [['id', 'ASC']] });
  if (existing) return existing;
  const port = Number(process.env.SMTP_PORT || 587);
  return MailSetting.create({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number.isInteger(port) && port > 0 ? port : 587,
    secure: port === 465,
    username: process.env.SMTP_USER || '',
    password: process.env.SMTP_PASS || '',
    from_name: 'UGTA Foundation',
    from_email: process.env.SMTP_USER || '',
    notify_email: process.env.CONTACT_FORM_EMAIL || 'info@ugtafoundation.org',
  });
}

async function readSettings() {
  const row = await ensureSettings();
  return present(row);
}

async function readMailerConfig() {
  const row = await ensureSettings();
  return {
    host: row.host || '',
    port: Number(row.port) || 587,
    secure: Boolean(row.secure),
    username: row.username || '',
    password: row.password || '',
    fromName: row.from_name || 'UGTA Foundation',
    fromEmail: row.from_email || row.username || '',
  };
}

async function saveSettings(body) {
  const row = await ensureSettings();
  const host = text(body.host, 255, 'SMTP host');
  const username = text(body.username, 255, 'SMTP username');
  const password = String(body.password ?? '');
  const port = Number(body.port);
  if (!host) fail('SMTP host is required');
  if (!username) fail('SMTP username is required');
  if (!Number.isInteger(port) || port < 1 || port > 65535) fail('SMTP port must be between 1 and 65535');
  if (password.length > 500) fail('SMTP password is too long');
  if (/[<>]/.test(password)) fail('SMTP password cannot include HTML');
  if (!password && !row.password) fail('SMTP password is required');

  const next = {
    host,
    port,
    secure: Boolean(body.secure),
    username,
    from_name: text(body.fromName, 120, 'From name') || 'UGTA Foundation',
    from_email: emailValue(body.fromEmail, 'From email', false),
  };
  if (password) next.password = password;
  await row.update(next);
  return present(row);
}

module.exports = { readSettings, readMailerConfig, saveSettings };
