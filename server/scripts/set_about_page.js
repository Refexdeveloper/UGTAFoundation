/**
 * Store the live About page copy.
 * Leaves an existing hero image in place when one is already set.
 */
require('dotenv').config();
const { sequelize, AboutPage } = require('../models');
const defaults = require('../data/aboutDefaults');

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const row = await AboutPage.findOne();
  const hero = row?.hero && typeof row.hero === 'object' ? row.hero : {};
  const nextHero = {
    ...defaults.hero,
    image_url: hero.image_url || defaults.hero.image_url,
    object_position: hero.object_position || defaults.hero.object_position,
  };

  if (row) {
    await row.update({
      hero: nextHero,
      story: defaults.story,
      vision: defaults.vision,
      mission: defaults.mission,
      values: defaults.values,
      details: defaults.details,
    });
  } else {
    await AboutPage.create({
      hero: defaults.hero,
      story: defaults.story,
      vision: defaults.vision,
      mission: defaults.mission,
      values: defaults.values,
      details: defaults.details,
    });
  }

  console.log('About page CMS now matches the live page.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('About page update failed:', error.message);
  process.exit(1);
});
