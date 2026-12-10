const { Op } = require('sequelize');
const { sequelize, GalleryCard, GalleryCardImage } = require('../models');
const defaults = require('../data/galleryDefaults');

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
  const cleaned = text(value, 2000);
  if (!cleaned) fail('An image URL is required');
  const ok =
    cleaned.startsWith('/') ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://');
  if (!ok) fail('Image URL must start with http://, https://, or /');
  return cleaned;
}

function present(cards) {
  return {
    cards: cards.map((card) => ({
      id: card.id,
      title: card.title,
      caption: card.caption,
      images: (card.images || [])
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((image) => ({
          id: image.id,
          imageUrl: image.image_url,
          altText: image.alt_text,
        })),
    })),
  };
}

async function ensureGallery() {
  const count = await GalleryCard.count();
  if (count) return;
  await sequelize.transaction(async (transaction) => {
    for (let index = 0; index < defaults.length; index += 1) {
      const story = defaults[index];
      const card = await GalleryCard.create(
        { title: story.title, caption: story.caption, sort_order: index },
        { transaction }
      );
      await GalleryCardImage.create(
        {
          card_id: card.id,
          image_url: story.image,
          alt_text: story.title,
          sort_order: 0,
        },
        { transaction }
      );
    }
  });
}

async function readGallery() {
  await ensureGallery();
  const cards = await GalleryCard.findAll({
    include: [{ model: GalleryCardImage, as: 'images' }],
    order: [
      ['sort_order', 'ASC'],
      [{ model: GalleryCardImage, as: 'images' }, 'sort_order', 'ASC'],
    ],
  });
  return present(cards);
}

async function saveGallery(body) {
  const incoming = Array.isArray(body.cards) ? body.cards : null;
  if (!incoming) fail('Gallery cards are required');
  if (incoming.length > 40) fail('Add no more than 40 gallery cards');

  const cards = incoming.map((card) => {
    const images = Array.isArray(card.images) ? card.images : [];
    if (!images.length || images.length > 24) fail('Each card needs between 1 and 24 images');
    return {
      id: Number(card.id),
      title: required(card.title, 200, 'Card title'),
      caption: text(card.caption, 400),
      images: images.map((image) => ({
        id: Number(image.id),
        imageUrl: imageValue(image.imageUrl),
        altText: text(image.altText, 200),
      })),
    };
  });

  await sequelize.transaction(async (transaction) => {
    const keep = cards.map((card) => card.id).filter((id) => Number.isInteger(id) && id > 0);
    const removed = await GalleryCard.findAll({
      where: keep.length ? { id: { [Op.notIn]: keep } } : {},
      transaction,
    });
    const removedIds = removed.map((row) => row.id);
    if (removedIds.length) {
      await GalleryCardImage.destroy({ where: { card_id: { [Op.in]: removedIds } }, transaction });
      await GalleryCard.destroy({ where: { id: { [Op.in]: removedIds } }, transaction });
    }

    for (let index = 0; index < cards.length; index += 1) {
      const card = cards[index];
      let row = Number.isInteger(card.id) && card.id > 0
        ? await GalleryCard.findByPk(card.id, { transaction })
        : null;
      if (row) {
        await row.update({ title: card.title, caption: card.caption, sort_order: index }, { transaction });
      } else {
        row = await GalleryCard.create(
          { title: card.title, caption: card.caption, sort_order: index },
          { transaction }
        );
      }

      const keepImages = card.images.map((image) => image.id).filter((id) => Number.isInteger(id) && id > 0);
      await GalleryCardImage.destroy({
        where: {
          card_id: row.id,
          ...(keepImages.length ? { id: { [Op.notIn]: keepImages } } : {}),
        },
        transaction,
      });

      for (let imageIndex = 0; imageIndex < card.images.length; imageIndex += 1) {
        const image = card.images[imageIndex];
        const payload = {
          card_id: row.id,
          image_url: image.imageUrl,
          alt_text: image.altText || card.title,
          sort_order: imageIndex,
        };
        const existing = Number.isInteger(image.id) && image.id > 0
          ? await GalleryCardImage.findOne({ where: { id: image.id, card_id: row.id }, transaction })
          : null;
        if (existing) await existing.update(payload, { transaction });
        else await GalleryCardImage.create(payload, { transaction });
      }
    }
  });

  return readGallery();
}

module.exports = { readGallery, saveGallery };
