const { AboutPage } = require('../models');
const defaults = require('../data/aboutDefaults');

function text(value, max) {
  const cleaned = String(value ?? '').trim();
  if (cleaned.length > max) {
    const error = new Error(`Text is longer than ${max} characters`);
    error.status = 400;
    throw error;
  }
  return cleaned;
}

function required(value, max, label) {
  const cleaned = text(value, max);
  if (!cleaned) {
    const error = new Error(`${label} is required`);
    error.status = 400;
    throw error;
  }
  return cleaned;
}

function imageValue(value) {
  const cleaned = required(value, 2000, 'Image');
  const ok =
    cleaned.startsWith('/') ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://');
  if (!ok) {
    const error = new Error('Image URL must start with http://, https://, or /');
    error.status = 400;
    throw error;
  }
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

function lines(items, max, label) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.length > max) {
    const error = new Error(`Add between 1 and ${max} ${label}`);
    error.status = 400;
    throw error;
  }
  return list.map((item) => required(item, 400, 'Line'));
}

function block(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  return fallback;
}

function list(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

async function ensureAbout() {
  const existing = await AboutPage.findOne();
  if (existing) return existing;
  return AboutPage.create({
    hero: defaults.hero,
    story: defaults.story,
    vision: defaults.vision,
    mission: defaults.mission,
    values: defaults.values,
    details: defaults.details,
  });
}

function present(row) {
  const hero = block(row.hero, defaults.hero);
  const story = block(row.story, defaults.story);
  const vision = block(row.vision, defaults.vision);
  const mission = block(row.mission, defaults.mission);
  const values = block(row.values, defaults.values);
  return {
    hero: {
      title: hero.title || '',
      subtitle: hero.subtitle || '',
      imageUrl: hero.image_url || hero.imageUrl || '',
      objectPosition: positionValue(hero.object_position || hero.objectPosition),
    },
    story: {
      eyebrow: story.eyebrow || '',
      body: story.body || '',
    },
    vision: {
      eyebrow: vision.eyebrow || '',
      body: vision.body || '',
    },
    mission: {
      eyebrow: mission.eyebrow || '',
      items: list(mission.items, []),
    },
    values: {
      eyebrow: values.eyebrow || '',
      heading: values.heading || '',
      items: list(values.items, []),
    },
    details: list(row.details, defaults.details).map((item) => ({
      label: item.label || '',
      value: item.value || '',
    })),
  };
}

async function readAbout() {
  const row = await ensureAbout();
  return present(row);
}

async function saveHero(body) {
  const row = await ensureAbout();
  await row.update({
    hero: {
      title: required(body.title, 200, 'Title'),
      subtitle: text(body.subtitle, 300),
      image_url: imageValue(body.imageUrl),
      object_position: positionValue(body.objectPosition),
    },
  });
  return readAbout();
}

async function saveStory(body) {
  const row = await ensureAbout();
  await row.update({
    story: {
      eyebrow: required(body.eyebrow, 120, 'Title'),
      body: required(body.body, 6000, 'Body'),
    },
  });
  return readAbout();
}

async function saveVision(body) {
  const row = await ensureAbout();
  await row.update({
    vision: {
      eyebrow: required(body.eyebrow, 120, 'Title'),
      body: required(body.body, 2000, 'Vision'),
    },
  });
  return readAbout();
}

async function saveMission(body) {
  const row = await ensureAbout();
  await row.update({
    mission: {
      eyebrow: required(body.eyebrow, 120, 'Title'),
      items: lines(body.items, 12, 'mission points'),
    },
  });
  return readAbout();
}

async function saveValues(body) {
  const row = await ensureAbout();
  await row.update({
    values: {
      eyebrow: required(body.eyebrow, 120, 'Eyebrow'),
      heading: required(body.heading, 120, 'Heading'),
      items: lines(body.items, 12, 'values'),
    },
  });
  return readAbout();
}

async function saveDetails(body) {
  const row = await ensureAbout();
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length || items.length > 6) {
    const error = new Error('Add between 1 and 6 details');
    error.status = 400;
    throw error;
  }
  await row.update({
    details: items.map((item) => ({
      label: required(item.label, 120, 'Label'),
      value: required(item.value, 400, 'Detail'),
    })),
  });
  return readAbout();
}

module.exports = {
  ensureAbout,
  readAbout,
  saveHero,
  saveStory,
  saveVision,
  saveMission,
  saveValues,
  saveDetails,
};
