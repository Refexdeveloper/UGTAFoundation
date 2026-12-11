/**
 * Store the live Donate page copy.
 * Leaves an existing hero image in place when one is already set.
 */
require('dotenv').config();
const { sequelize, DonatePage } = require('../models');
const defaults = require('../data/donateDefaults');

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const row = await DonatePage.findOne();
  const hero = row?.hero && typeof row.hero === 'object' ? row.hero : {};
  const nextHero = {
    ...defaults.hero,
    image_url: hero.image_url || defaults.hero.image_url,
    object_position: hero.object_position || defaults.hero.object_position,
  };

  if (row) {
    await row.update({
      hero: nextHero,
      intro: defaults.intro,
      direct: defaults.direct,
      support: defaults.support,
    });
  } else {
    await DonatePage.create({
      hero: defaults.hero,
      intro: defaults.intro,
      direct: defaults.direct,
      support: defaults.support,
    });
  }

  console.log('Donate page CMS now matches the live page.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('Donate page update failed:', error.message);
  process.exit(1);
});
