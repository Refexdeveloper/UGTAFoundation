/**
 * Store the live Our Impact page copy.
 * Leaves an existing hero image in place when one is already set.
 */
require('dotenv').config();
const { sequelize, ImpactPage } = require('../models');
const defaults = require('../data/impactDefaults');

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const row = await ImpactPage.findOne();
  const hero = row?.hero && typeof row.hero === 'object' ? row.hero : {};
  const nextHero = {
    ...defaults.hero,
    image_url: hero.image_url || defaults.hero.image_url,
    object_position: hero.object_position || defaults.hero.object_position,
  };

  if (row) {
    await row.update({
      hero: nextHero,
      glance: defaults.glance,
      figures: defaults.figures,
      sdgs: defaults.sdgs,
    });
  } else {
    await ImpactPage.create({
      hero: defaults.hero,
      glance: defaults.glance,
      figures: defaults.figures,
      sdgs: defaults.sdgs,
    });
  }

  console.log('Impact page CMS now matches the live page.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('Impact page update failed:', error.message);
  process.exit(1);
});
