const { Op } = require('sequelize');
const {
  sequelize,
  HomeHero,
  HomeHeroImage,
  HomeAbout,
  HomeImpact,
  HomeImpactStat,
  HomeProgrammeSection,
  HomeProgrammeCard,
  HomeSupport,
  HomeSupportCard,
  HomeCta,
  HomeSdg,
} = require('../models');
const defaults = require('../data/homeDefaults');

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

function linkValue(value) {
  const cleaned = text(value, 200);
  if (!cleaned) {
    const error = new Error('A link is required');
    error.status = 400;
    throw error;
  }
  if (/^\s*javascript:/i.test(cleaned)) {
    const error = new Error('That link is not allowed');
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

function imageValue(value) {
  const cleaned = text(value, 2000);
  if (!cleaned) {
    const error = new Error('An image URL is required');
    error.status = 400;
    throw error;
  }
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

async function ensureHome() {
  const existing = await HomeHero.findOne();
  if (existing) return;

  await sequelize.transaction(async (transaction) => {
    await HomeHero.create(defaults.hero, { transaction });
    await HomeHeroImage.bulkCreate(defaults.heroImages, { transaction });
    await HomeAbout.create(defaults.about, { transaction });
    await HomeImpact.create(defaults.impact, { transaction });
    await HomeImpactStat.bulkCreate(defaults.impactStats, { transaction });
    await HomeProgrammeSection.create(defaults.programmes, { transaction });
    await HomeProgrammeCard.bulkCreate(defaults.programmeCards, { transaction });
    await HomeSupport.create(defaults.support, { transaction });
    await HomeSupportCard.bulkCreate(defaults.supportCards, { transaction });
    await HomeCta.create(defaults.cta, { transaction });
    await HomeSdg.create(defaults.sdg, { transaction });
  });
}

function sdgItems(value) {
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function ensureSdg() {
  const existing = await HomeSdg.findOne();
  if (existing) return existing;
  return HomeSdg.create(defaults.sdg);
}

function imageJson(row) {
  return {
    id: row.id,
    imageUrl: row.image_url,
    altText: row.alt_text,
    objectPosition: positionValue(row.object_position),
    sortOrder: row.sort_order,
  };
}

async function readHome() {
  await ensureHome();
  const sdg = await ensureSdg();
  const [hero, images, about, impact, stats, programmes, cards, support, supportCards, cta] =
    await Promise.all([
      HomeHero.findOne(),
      HomeHeroImage.findAll({ order: [['sort_order', 'ASC'], ['id', 'ASC']] }),
      HomeAbout.findOne(),
      HomeImpact.findOne(),
      HomeImpactStat.findAll({ order: [['sort_order', 'ASC'], ['id', 'ASC']] }),
      HomeProgrammeSection.findOne(),
      HomeProgrammeCard.findAll({ order: [['sort_order', 'ASC'], ['id', 'ASC']] }),
      HomeSupport.findOne(),
      HomeSupportCard.findAll({ order: [['sort_order', 'ASC'], ['id', 'ASC']] }),
      HomeCta.findOne(),
    ]);

  return {
    hero: {
      id: hero.id,
      eyebrow: hero.eyebrow,
      title: hero.title,
      subtitle: hero.subtitle,
      description: hero.description,
      primaryCtaLabel: hero.primary_cta_label,
      primaryCtaLink: hero.primary_cta_link,
      secondaryCtaLabel: hero.secondary_cta_label,
      secondaryCtaLink: hero.secondary_cta_link,
      images: images.map(imageJson),
    },
    about: {
      id: about.id,
      eyebrow: about.eyebrow,
      heading: about.heading,
      body: about.body,
      supporting: about.supporting,
      ctaLabel: about.cta_label,
      ctaLink: about.cta_link,
    },
    impact: {
      id: impact.id,
      eyebrow: impact.eyebrow,
      heading: impact.heading,
      linkLabel: impact.link_label,
      linkHref: impact.link_href,
      stats: stats.map((stat) => ({
        id: stat.id,
        value: stat.value,
        label: stat.label,
        sortOrder: stat.sort_order,
      })),
    },
    programmes: {
      id: programmes.id,
      eyebrow: programmes.eyebrow,
      heading: programmes.heading,
      description: programmes.description,
      cards: cards.map((card) => ({
        id: card.id,
        slug: card.slug,
        title: card.title,
        summary: card.summary,
        imageUrl: card.image_url,
        objectPosition: positionValue(card.object_position),
        sortOrder: card.sort_order,
      })),
    },
    support: {
      id: support.id,
      eyebrow: support.eyebrow,
      heading: support.heading,
      ctaLabel: support.cta_label,
      ctaLink: support.cta_link,
      cards: supportCards.map((card) => ({
        id: card.id,
        title: card.title,
        copy: card.copy,
        link: card.link,
        imageUrl: card.image_url,
        objectPosition: positionValue(card.object_position),
        sortOrder: card.sort_order,
      })),
    },
    cta: {
      id: cta.id,
      heading: cta.heading,
      body: cta.body,
      primaryLabel: cta.primary_label,
      primaryLink: cta.primary_link,
      secondaryLabel: cta.secondary_label,
      secondaryLink: cta.secondary_link,
      imageUrl: cta.image_url,
      objectPosition: positionValue(cta.object_position),
    },
    sdgs: {
      id: sdg.id,
      heading: sdg.heading,
      items: sdgItems(sdg.items),
    },
  };
}

async function replaceRows(Model, rows, build, transaction) {
  const keep = rows.map((row) => Number(row.id)).filter((id) => Number.isInteger(id) && id > 0);
  await Model.destroy({
    where: keep.length ? { id: { [Op.notIn]: keep } } : {},
    transaction,
  });
  for (let index = 0; index < rows.length; index += 1) {
    const payload = { ...build(rows[index]), sort_order: index };
    const id = Number(rows[index].id);
    if (Number.isInteger(id) && id > 0) {
      const found = await Model.findByPk(id, { transaction });
      if (found) await found.update(payload, { transaction });
      else await Model.create(payload, { transaction });
    } else {
      await Model.create(payload, { transaction });
    }
  }
}

async function saveHero(body) {
  const hero = await HomeHero.findOne();
  if (!hero) await ensureHome();
  const row = await HomeHero.findOne();
  const images = Array.isArray(body.images) ? body.images : [];
  if (!images.length || images.length > 12) {
    const error = new Error('Add between 1 and 12 hero images');
    error.status = 400;
    throw error;
  }

  await sequelize.transaction(async (transaction) => {
    await row.update(
      {
        eyebrow: text(body.eyebrow, 200),
        title: required(body.title, 200, 'Title'),
        subtitle: text(body.subtitle, 300),
        description: text(body.description, 2000),
        primary_cta_label: required(body.primaryCtaLabel, 80, 'Primary button label'),
        primary_cta_link: linkValue(body.primaryCtaLink),
        secondary_cta_label: required(body.secondaryCtaLabel, 80, 'Secondary button label'),
        secondary_cta_link: linkValue(body.secondaryCtaLink),
      },
      { transaction }
    );
    await replaceRows(
      HomeHeroImage,
      images,
      (image) => ({
        image_url: imageValue(image.imageUrl),
        alt_text: text(image.altText, 200),
        object_position: positionValue(image.objectPosition),
      }),
      transaction
    );
  });
  return readHome();
}

async function saveAbout(body) {
  await ensureHome();
  const row = await HomeAbout.findOne();
  await row.update({
    eyebrow: text(body.eyebrow, 120),
    heading: required(body.heading, 300, 'Heading'),
    body: required(body.body, 4000, 'Body'),
    supporting: text(body.supporting, 1000),
    cta_label: required(body.ctaLabel, 80, 'Button label'),
    cta_link: linkValue(body.ctaLink),
  });
  return readHome();
}

async function saveImpact(body) {
  await ensureHome();
  const row = await HomeImpact.findOne();
  const stats = Array.isArray(body.stats) ? body.stats : [];
  if (!stats.length || stats.length > 12) {
    const error = new Error('Add between 1 and 12 impact figures');
    error.status = 400;
    throw error;
  }
  await sequelize.transaction(async (transaction) => {
    await row.update(
      {
        eyebrow: text(body.eyebrow, 120),
        heading: required(body.heading, 300, 'Heading'),
        link_label: required(body.linkLabel, 120, 'Link label'),
        link_href: linkValue(body.linkHref),
      },
      { transaction }
    );
    await replaceRows(
      HomeImpactStat,
      stats,
      (stat) => ({
        value: required(stat.value, 80, 'Stat value'),
        label: required(stat.label, 200, 'Stat label'),
      }),
      transaction
    );
  });
  return readHome();
}

async function saveProgrammes(body) {
  await ensureHome();
  const row = await HomeProgrammeSection.findOne();
  const cards = Array.isArray(body.cards) ? body.cards : [];
  if (!cards.length || cards.length > 8) {
    const error = new Error('Add between 1 and 8 programme cards');
    error.status = 400;
    throw error;
  }
  await sequelize.transaction(async (transaction) => {
    await row.update(
      {
        eyebrow: text(body.eyebrow, 120),
        heading: required(body.heading, 200, 'Heading'),
        description: text(body.description, 2000),
      },
      { transaction }
    );
    await replaceRows(
      HomeProgrammeCard,
      cards,
      (card) => ({
        slug: text(card.slug, 80).toLowerCase().replace(/[^a-z0-9-]/g, '') || 'programme',
        title: required(card.title, 160, 'Card title'),
        summary: text(card.summary, 2000),
        image_url: imageValue(card.imageUrl),
        object_position: positionValue(card.objectPosition),
      }),
      transaction
    );
  });
  return readHome();
}

async function saveSupport(body) {
  await ensureHome();
  const row = await HomeSupport.findOne();
  const cards = Array.isArray(body.cards) ? body.cards : [];
  if (!cards.length || cards.length > 8) {
    const error = new Error('Add between 1 and 8 support cards');
    error.status = 400;
    throw error;
  }
  await sequelize.transaction(async (transaction) => {
    await row.update(
      {
        eyebrow: text(body.eyebrow, 120),
        heading: required(body.heading, 200, 'Heading'),
        cta_label: required(body.ctaLabel, 80, 'Button label'),
        cta_link: linkValue(body.ctaLink),
      },
      { transaction }
    );
    await replaceRows(
      HomeSupportCard,
      cards,
      (card) => ({
        title: required(card.title, 200, 'Card title'),
        copy: text(card.copy, 1000),
        link: linkValue(card.link),
        image_url: imageValue(card.imageUrl),
        object_position: positionValue(card.objectPosition),
      }),
      transaction
    );
  });
  return readHome();
}

function sdgPayload(items) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.length > 17) {
    const error = new Error('Add between 1 and 17 SDGs');
    error.status = 400;
    throw error;
  }
  return list.map((item) => {
    const id = Number(item.id);
    if (!Number.isInteger(id) || id < 1 || id > 17) {
      const error = new Error('Each SDG needs a number from 1 to 17');
      error.status = 400;
      throw error;
    }
    return {
      id,
      title: required(item.title, 120, 'SDG title'),
      note: text(item.note, 400),
    };
  });
}

async function saveSdgs(body) {
  const row = await ensureSdg();
  await row.update({
    heading: required(body.heading, 200, 'Heading'),
    items: JSON.stringify(sdgPayload(body.items)),
  });
  return readHome();
}

async function saveCta(body) {
  await ensureHome();
  const row = await HomeCta.findOne();
  await row.update({
    heading: required(body.heading, 300, 'Heading'),
    body: text(body.body, 2000),
    primary_label: required(body.primaryLabel, 80, 'Primary button label'),
    primary_link: linkValue(body.primaryLink),
    secondary_label: required(body.secondaryLabel, 80, 'Secondary button label'),
    secondary_link: linkValue(body.secondaryLink),
    image_url: imageValue(body.imageUrl),
    object_position: positionValue(body.objectPosition),
  });
  return readHome();
}

module.exports = {
  ensureHome,
  readHome,
  saveHero,
  saveAbout,
  saveImpact,
  saveProgrammes,
  saveSupport,
  saveSdgs,
  saveCta,
};
