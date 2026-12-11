const { DonatePage } = require('../models');
const defaults = require('../data/donateDefaults');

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

function linkValue(value) {
  const cleaned = required(value, 200, 'Button link');
  if (/^\s*javascript:/i.test(cleaned)) fail('That link is not allowed');
  return cleaned;
}

function iconValue(value) {
  const cleaned = text(value, 80) || 'ri-leaf-line';
  if (!/^ri-[a-z0-9-]+$/.test(cleaned)) fail('Choose a Remix icon name, such as ri-leaf-line');
  return cleaned;
}

function emailValue(value) {
  const cleaned = required(value, 200, 'Email');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) fail('Enter a valid email address');
  return cleaned;
}

function block(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  return fallback;
}

function lines(items, max, label) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.length > max) fail(`Add between 1 and ${max} ${label}`);
  return list.map((item) => required(item, 300, 'Line'));
}

async function ensureDonate() {
  const existing = await DonatePage.findOne();
  if (existing) return existing;
  return DonatePage.create({
    hero: defaults.hero,
    intro: defaults.intro,
    direct: defaults.direct,
    support: defaults.support,
  });
}

function present(row) {
  const hero = block(row.hero, defaults.hero);
  const intro = block(row.intro, defaults.intro);
  const direct = block(row.direct, defaults.direct);
  const support = block(row.support, defaults.support);
  return {
    hero: {
      title: hero.title || '',
      subtitle: hero.subtitle || '',
      imageUrl: hero.image_url || hero.imageUrl || '',
      objectPosition: positionValue(hero.object_position || hero.objectPosition),
    },
    intro: {
      eyebrow: intro.eyebrow || '',
      heading: intro.heading || '',
      body: intro.body || '',
      points: Array.isArray(intro.points) ? intro.points : defaults.intro.points,
    },
    direct: {
      heading: direct.heading || '',
      before: direct.before || '',
      email: direct.email || '',
      after: direct.after || '',
      ctaLabel: direct.cta_label || direct.ctaLabel || '',
      ctaLink: direct.cta_link || direct.ctaLink || '',
    },
    support: {
      heading: support.heading || '',
      buttonLabel: support.button_label || support.buttonLabel || '',
      items: (Array.isArray(support.items) ? support.items : defaults.support.items).map((item) => ({
        icon: item.icon || 'ri-leaf-line',
        title: item.title || '',
        lead: item.lead || '',
      })),
    },
  };
}

async function readDonate() {
  const row = await ensureDonate();
  return present(row);
}

async function saveHero(body) {
  const row = await ensureDonate();
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 400),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readDonate();
}

async function saveIntro(body) {
  const row = await ensureDonate();
  await row.update({
    intro: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 200, 'Heading'),
      body: required(body.body, 2000, 'Text'),
      points: lines(body.points, 8, 'points'),
    },
  });
  return readDonate();
}

async function saveDirect(body) {
  const row = await ensureDonate();
  await row.update({
    direct: {
      heading: required(body.heading, 200, 'Heading'),
      before: required(body.before, 200, 'Text before the email'),
      email: emailValue(body.email),
      after: required(body.after, 300, 'Text after the email'),
      cta_label: required(body.ctaLabel, 80, 'Button label'),
      cta_link: linkValue(body.ctaLink),
    },
  });
  return readDonate();
}

async function saveSupport(body) {
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length || items.length > 8) fail('Add between 1 and 8 support areas');
  const row = await ensureDonate();
  await row.update({
    support: {
      heading: required(body.heading, 200, 'Heading'),
      button_label: required(body.buttonLabel, 80, 'Button label'),
      items: items.map((item) => ({
        icon: iconValue(item.icon),
        title: required(item.title, 200, 'Title'),
        lead: required(item.lead, 400, 'Description'),
      })),
    },
  });
  return readDonate();
}

module.exports = {
  ensureDonate,
  readDonate,
  saveHero,
  saveIntro,
  saveDirect,
  saveSupport,
};
