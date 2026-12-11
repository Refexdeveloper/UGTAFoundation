/**
 * Align stored home-page copy with the live page.
 * Leaves hero text and hero images untouched.
 */
require('dotenv').config();
const {
  sequelize,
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

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const about = await HomeAbout.findOne();
  if (about) await about.update(defaults.about);

  const impact = await HomeImpact.findOne();
  if (impact) await impact.update(defaults.impact);

  await HomeImpactStat.destroy({ where: {} });
  await HomeImpactStat.bulkCreate(defaults.impactStats);

  const programmes = await HomeProgrammeSection.findOne();
  if (programmes) await programmes.update(defaults.programmes);

  const cards = await HomeProgrammeCard.findAll();
  for (const card of defaults.programmeCards) {
    const row = cards.find((item) => item.slug === card.slug);
    if (!row) continue;
    await row.update({
      title: card.title,
      summary: card.summary,
      sort_order: card.sort_order,
      image_url: row.image_url || card.image_url,
    });
  }

  const support = await HomeSupport.findOne();
  if (support) await support.update(defaults.support);

  const supportCards = await HomeSupportCard.findAll({
    order: [
      ['sort_order', 'ASC'],
      ['id', 'ASC'],
    ],
  });
  for (let index = 0; index < supportCards.length && index < defaults.supportCards.length; index += 1) {
    const card = defaults.supportCards[index];
    await supportCards[index].update({
      title: card.title,
      copy: card.copy,
      link: card.link,
      image_url: card.image_url,
      sort_order: card.sort_order,
    });
  }

  const cta = await HomeCta.findOne();
  if (cta) {
    await cta.update({
      heading: defaults.cta.heading,
      body: defaults.cta.body,
      primary_label: defaults.cta.primary_label,
      primary_link: defaults.cta.primary_link,
      secondary_label: defaults.cta.secondary_label,
      secondary_link: defaults.cta.secondary_link,
    });
  }

  const sdg = await HomeSdg.findOne();
  if (sdg) await sdg.update(defaults.sdg);
  else await HomeSdg.create(defaults.sdg);

  console.log('Home page CMS now matches the live page. Hero images were left as they are.');
  await sequelize.close();
}

main().catch((error) => {
  console.error('Home page update failed:', error.message);
  process.exit(1);
});
