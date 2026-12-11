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

function present(row) {
  const hero = block(row.hero, defaults.hero);
  const details = block(row.details, defaults.details);
  const items = Array.isArray(details.items) ? details.items : defaults.details.items;
  return {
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
}

async function readContact() {
  const row = await ensureContact();
  return present(row);
}

async function saveHero(body) {
  const row = await ensureContact();
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 500),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readContact();
}

async function saveDetails(body) {
  const row = await ensureContact();
  await row.update({
    details: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 200, 'Heading'),
      items: detailPayload(body.items),
    },
  });
  return readContact();
}

module.exports = {
  ensureContact,
  readContact,
  saveHero,
  saveDetails,
};
