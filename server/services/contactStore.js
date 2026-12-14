const { ContactPage } = require('../models');
const defaults = require('../data/contactDefaults');

function fail(message) {
  const error = new Error(message);
  error.status = 400;
  throw error;
}

function text(value, max) {
  const cleaned = String(value ?? '').trim();
  if (cleaned.length > max) fail(`Text is longer than ${max} characters`);
  return cleaned;
}

function required(value, max, label) {
  const cleaned = text(value, max);
  if (!cleaned) fail(`${label} is required`);
  return cleaned;
}

function imageValue(value) {
  const cleaned = required(value, 2000, 'Image');
  const ok =
    cleaned.startsWith('/') ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://');
  if (!ok) fail('Image URL must start with http://, https://, or /');
  return cleaned;
}

function positionValue(value) {
  const parts = String(value ?? 'center').trim().toLowerCase().split(/\s+/);
  if (parts.length === 1) {
    if (parts[0] === 'top' || parts[0] === 'bottom') return `center ${parts[0]}`;
    if (parts[0] === 'left' || parts[0] === 'right') return `${parts[0]} center`;
    return 'center center';
  }
  const x = parts[0] === 'left' || parts[0] === 'right' ? parts[0] : 'center';
  const y = parts[1] === 'top' || parts[1] === 'bottom' ? parts[1] : 'center';
  return `${x} ${y}`;
}

function block(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  return fallback;
}

function kindValue(value) {
  const kind = text(value, 20);
  if (kind === 'email' || kind === 'phone' || kind === 'office') return kind;
  fail('Each detail must be an office, email, or phone');
}

function emailList(value) {
  const list = Array.isArray(value) ? value : [];
  const cleaned = [];
  const seen = new Set();
  for (const item of list) {
    const email = String(item ?? '').trim().toLowerCase();
    if (!email) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) fail('Enter a valid notification email');
    if (seen.has(email)) continue;
    seen.add(email);
    cleaned.push(email);
  }
  if (!cleaned.length || cleaned.length > 10) fail('Add between 1 and 10 notification emails');
  return cleaned;
}

function storedEmails(details) {
  const raw = Array.isArray(details.notify_emails)
    ? details.notify_emails
    : Array.isArray(details.notifyEmails)
      ? details.notifyEmails
      : null;
  if (!raw || !raw.length) return ['info@ugtafoundation.org'];
  return raw.map((item) => String(item).trim().toLowerCase()).filter(Boolean);
}

function detailPayload(items) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.length > 8) fail('Add between 1 and 8 contact details');
  return list.map((item) => ({
    kind: kindValue(item.kind),
    label: required(item.label, 80, 'Label'),
    value: required(item.value, 300, 'Detail'),
  }));
}

async function ensureContact() {
  const existing = await ContactPage.findOne();
  if (existing) return existing;
  return ContactPage.create({
    hero: defaults.hero,
    details: defaults.details,
  });
}

function present(row, admin) {
  const hero = block(row.hero, defaults.hero);
  const details = block(row.details, defaults.details);
  const items = Array.isArray(details.items) ? details.items : defaults.details.items;
  const result = {
    hero: {
      title: hero.title || '',
      subtitle: hero.subtitle || '',
      imageUrl: hero.image_url || hero.imageUrl || '',
      objectPosition: positionValue(hero.object_position || hero.objectPosition),
    },
    details: {
      eyebrow: details.eyebrow || '',
      heading: details.heading || '',
      items: items.map((item) => ({
        kind: item.kind === 'email' || item.kind === 'phone' ? item.kind : 'office',
        label: item.label || '',
        value: item.value || '',
      })),
    },
  };
  if (admin) result.notifyEmails = storedEmails(details);
  return result;
}

async function readContact(admin = false) {
  const row = await ensureContact();
  return present(row, admin);
}

async function notificationEmails() {
  const row = await ensureContact();
  return storedEmails(block(row.details, defaults.details));
}

async function saveHero(body) {
  const row = await ensureContact();
  await row.update({
    hero: {
      title: text(body.title, 200),
      subtitle: text(body.subtitle, 500),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readContact(true);
}

async function saveDetails(body) {
  const row = await ensureContact();
  const current = block(row.details, defaults.details);
  await row.update({
    details: {
      eyebrow: text(body.eyebrow, 120),
      heading: text(body.heading, 200),
      items: detailPayload(body.items),
      notify_emails: storedEmails(current),
    },
  });
  return readContact(true);
}

async function saveNotifications(body) {
  const row = await ensureContact();
  const current = block(row.details, defaults.details);
  const items = Array.isArray(current.items) ? current.items : defaults.details.items;
  await row.update({
    details: {
      eyebrow: current.eyebrow || '',
      heading: current.heading || '',
      items,
      notify_emails: emailList(body.emails),
    },
  });
  return readContact(true);
}

module.exports = {
  ensureContact,
  readContact,
  notificationEmails,
  saveHero,
  saveDetails,
  saveNotifications,
};
