const { ImpactPage } = require('../models');
const defaults = require('../data/impactDefaults');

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

function spaced(value, max) {
  const cleaned = String(value ?? '');
  if (cleaned.length > max) fail(`Text is longer than ${max} characters`);
  return cleaned;
}

function iconValue(value) {
  const cleaned = text(value, 80) || 'ri-bar-chart-box-line';
  if (!/^ri-[a-z0-9-]+$/.test(cleaned)) fail('Choose a Remix icon name, such as ri-drop-line');
  return cleaned;
}

function block(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  return fallback;
}

function list(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

function figurePayload(items) {
  const listItems = Array.isArray(items) ? items : [];
  if (!listItems.length || listItems.length > 16) fail('Add between 1 and 16 figures');
  return listItems.map((item) => {
    const label = required(item.label, 200, 'Figure label');
    const prefix = spaced(item.prefix, 40);
    const suffix = spaced(item.suffix, 40);
    const display = text(item.display, 120);
    if (display) {
      return { icon: iconValue(item.icon), label, prefix, suffix, display, to: null };
    }
    const number = Number(item.to);
    if (!Number.isInteger(number) || number < 0 || number > 100000000) {
      fail(`Enter a whole number or a phrase for “${label}”`);
    }
    return { icon: iconValue(item.icon), label, prefix, suffix, display: '', to: number };
  });
}

function sdgPayload(items) {
  const listItems = Array.isArray(items) ? items : [];
  if (!listItems.length || listItems.length > 17) fail('Add between 1 and 17 SDGs');
  return listItems.map((item) => {
    const id = Number(item.id);
    if (!Number.isInteger(id) || id < 1 || id > 17) fail('Each SDG needs a number from 1 to 17');
    return {
      id,
      title: required(item.title, 120, 'SDG title'),
      note: text(item.note, 400),
    };
  });
}

function presentFigure(item) {
  const metric = { label: item.label || '' };
  if (item.prefix) metric.prefix = item.prefix;
  if (item.suffix) metric.suffix = item.suffix;
  if (item.display) metric.display = item.display;
  else if (item.to != null) metric.to = Number(item.to);
  return { icon: item.icon || 'ri-bar-chart-box-line', metric };
}

async function ensureImpact() {
  const existing = await ImpactPage.findOne();
  if (existing) return existing;
  return ImpactPage.create({
    hero: defaults.hero,
    glance: defaults.glance,
    figures: defaults.figures,
    sdgs: defaults.sdgs,
  });
}

function present(row) {
  const hero = block(row.hero, defaults.hero);
  const glance = block(row.glance, defaults.glance);
  const sdgs = block(row.sdgs, defaults.sdgs);
  return {
    hero: {
      title: hero.title || '',
      subtitle: hero.subtitle || '',
      imageUrl: hero.image_url || hero.imageUrl || '',
      objectPosition: positionValue(hero.object_position || hero.objectPosition),
    },
    glance: {
      eyebrow: glance.eyebrow || '',
      heading: glance.heading || '',
      body: glance.body || '',
      ctaLabel: glance.cta_label || glance.ctaLabel || '',
      ctaLink: glance.cta_link || glance.ctaLink || '',
    },
    figures: list(row.figures, defaults.figures).map(presentFigure),
    sdgs: {
      eyebrow: sdgs.eyebrow || '',
      heading: sdgs.heading || '',
      items: list(sdgs.items, []),
    },
  };
}

async function readImpact() {
  const row = await ensureImpact();
  return present(row);
}

async function saveHero(body) {
  const row = await ensureImpact();
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 400),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readImpact();
}

async function saveGlance(body) {
  const row = await ensureImpact();
  await row.update({
    glance: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 200, 'Heading'),
      body: required(body.body, 4000, 'Text'),
      cta_label: required(body.ctaLabel, 80, 'Button label'),
      cta_link: linkValue(body.ctaLink),
    },
  });
  return readImpact();
}

async function saveFigures(body) {
  const row = await ensureImpact();
  await row.update({ figures: figurePayload(body.items) });
  return readImpact();
}

async function saveSdgs(body) {
  const row = await ensureImpact();
  await row.update({
    sdgs: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 200, 'Heading'),
      items: sdgPayload(body.items),
    },
  });
  return readImpact();
}

module.exports = {
  ensureImpact,
  readImpact,
  saveHero,
  saveGlance,
  saveFigures,
  saveSdgs,
};
