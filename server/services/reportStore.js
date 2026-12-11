const { ReportPage } = require('../models');
const defaults = require('../data/reportDefaults');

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

function asList(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

function documentPayload(items) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.length > 40) fail('Add between 1 and 40 reports');
  return list.map((item) => ({
    title: required(item.title, 200, 'Report title'),
    status: required(item.status, 80, 'Status'),
  }));
}

async function ensureReports() {
  const existing = await ReportPage.findOne();
  if (existing) return existing;
  return ReportPage.create({
    hero: defaults.hero,
    intro: defaults.intro,
    documents: defaults.documents,
  });
}

function present(row) {
  const hero = block(row.hero, defaults.hero);
  const intro = block(row.intro, defaults.intro);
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
    },
    documents: asList(row.documents, defaults.documents).map((item) => ({
      title: item.title || '',
      status: item.status || '',
    })),
  };
}

async function readReports() {
  const row = await ensureReports();
  return present(row);
}

async function saveHero(body) {
  const row = await ensureReports();
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 400),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readReports();
}

async function saveIntro(body) {
  const row = await ensureReports();
  await row.update({
    intro: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 200, 'Heading'),
      body: text(body.body, 2000),
    },
  });
  return readReports();
}

async function saveDocuments(body) {
  const row = await ensureReports();
  await row.update({ documents: documentPayload(body.items) });
  return readReports();
}

module.exports = {
  ensureReports,
  readReports,
  saveHero,
  saveIntro,
  saveDocuments,
};
