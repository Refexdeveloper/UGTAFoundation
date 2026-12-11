const { LegalPage } = require('../models');
const defaults = require('../data/legalDefaults');

const SLUGS = ['privacy', 'terms'];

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

function emailValue(value) {
  const cleaned = required(value, 200, 'Email');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) fail('Enter a valid email address');
  return cleaned;
}

function slugValue(slug) {
  if (!SLUGS.includes(slug)) fail('Unknown page');
  return slug;
}

function block(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  return fallback;
}

async function ensureLegal(slug) {
  const key = slugValue(slug);
  const existing = await LegalPage.findOne({ where: { slug: key } });
  if (existing) return existing;
  return LegalPage.create({
    slug: key,
    hero: defaults[key].hero,
    body: defaults[key].body,
  });
}

function present(row, slug) {
  const fallback = defaults[slug];
  const hero = block(row.hero, fallback.hero);
  const body = block(row.body, fallback.body);
  const closing = block(body.closing, fallback.body.closing);
  return {
    hero: {
      title: hero.title || '',
      subtitle: hero.subtitle || '',
      imageUrl: hero.image_url || hero.imageUrl || '',
      objectPosition: positionValue(hero.object_position || hero.objectPosition),
    },
    paragraphs: Array.isArray(body.paragraphs) ? body.paragraphs : fallback.body.paragraphs,
    closing: {
      before: closing.before || '',
      email: closing.email || '',
      after: closing.after ?? '.',
    },
  };
}

async function readLegal(slug) {
  const key = slugValue(slug);
  const row = await ensureLegal(key);
  return present(row, key);
}

async function saveHero(slug, body) {
  const key = slugValue(slug);
  const row = await ensureLegal(key);
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 400),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readLegal(key);
}

async function saveBody(slug, body) {
  const key = slugValue(slug);
  const paragraphs = Array.isArray(body.paragraphs) ? body.paragraphs : [];
  if (!paragraphs.length || paragraphs.length > 12) fail('Add between 1 and 12 paragraphs');
  const row = await ensureLegal(key);
  await row.update({
    body: {
      paragraphs: paragraphs.map((item) => required(item, 2000, 'Paragraph')),
      closing: {
        before: required(body.closing?.before, 300, 'Text before the email'),
        email: emailValue(body.closing?.email),
        after: text(body.closing?.after, 20) || '.',
      },
    },
  });
  return readLegal(key);
}

module.exports = {
  readLegal,
  saveHero,
  saveBody,
};
