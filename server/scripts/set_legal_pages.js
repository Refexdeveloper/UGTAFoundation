/**
 * Store the live Privacy Policy and Terms copy.
 * Leaves an existing hero image in place when one is already set.
 */
require('dotenv').config();
const { sequelize, LegalPage } = require('../models');
const defaults = require('../data/legalDefaults');

async function save(slug) {
  const row = await LegalPage.findOne({ where: { slug } });
  const hero = row?.hero && typeof row.hero === 'object' ? row.hero : {};
  const nextHero = {
    ...defaults[slug].hero,
    image_url: hero.image_url || defaults[slug].hero.image_url,
    object_position: hero.object_position || defaults[slug].hero.object_position,
  };
  if (row) {
    await row.update({ hero: nextHero, body: defaults[slug].body });
  } else {
    await LegalPage.create({ slug, hero: defaults[slug].hero, body: defaults[slug].body });
  }
}

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();
  await save('privacy');
  await save('terms');
  console.log('Privacy Policy and Terms CMS now match the live pages.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('Legal page update failed:', error.message);
  process.exit(1);
});
