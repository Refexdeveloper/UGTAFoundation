/**
 * Store the live Contact page copy outside the message form.
 * Leaves an existing hero image in place when one is already set.
 */
require('dotenv').config();
const { sequelize, ContactPage } = require('../models');
const defaults = require('../data/contactDefaults');

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const row = await ContactPage.findOne();
  const hero = row?.hero && typeof row.hero === 'object' ? row.hero : {};
  const nextHero = {
    ...defaults.hero,
    image_url: hero.image_url || defaults.hero.image_url,
    object_position: hero.object_position || defaults.hero.object_position,
  };

  if (row) {
    await row.update({
      hero: nextHero,
      details: defaults.details,
    });
  } else {
    await ContactPage.create({
      hero: defaults.hero,
      details: defaults.details,
    });
  }

  console.log('Contact page CMS now matches the live page.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('Contact page update failed:', error.message);
  process.exit(1);
});
