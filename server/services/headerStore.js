const { SiteHeader } = require('../models');

function fail(message) {
  const error = new Error(message);
  error.status = 400;
  throw error;
}

function logoValue(value) {
  const cleaned = String(value ?? '').trim();
  if (cleaned.length > 2000) fail('Text is longer than 2000 characters');
  if (!cleaned) return '';
  const ok =
    cleaned.startsWith('/') ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://');
  if (!ok) fail('Image URL must start with http://, https://, or /');
  return cleaned;
}

function present(row) {
  return { logoUrl: row.logo_url || '' };
}

async function ensureHeader() {
  const existing = await SiteHeader.findOne();
  if (existing) return existing;
  return SiteHeader.create({ logo_url: '' });
}

async function readHeader() {
  const row = await ensureHeader();
  return present(row);
}

async function saveHeader(body) {
  const row = await ensureHeader();
  await row.update({ logo_url: logoValue(body.logoUrl) });
  return present(row);
}

module.exports = { readHeader, saveHeader };
