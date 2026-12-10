const { Op } = require('sequelize');
const { sequelize, SiteFooter, FooterColumn, FooterLink } = require('../models');
const defaults = require('../data/footerDefaults');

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

function linkValue(value) {
  const cleaned = required(value, 300, 'Link URL');
  const ok =
    (cleaned.startsWith('/') && !cleaned.startsWith('//')) ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://') ||
    cleaned.startsWith('mailto:') ||
    cleaned.startsWith('tel:');
  if (!ok) fail('Link URL must start with /, http://, https://, mailto:, or tel:');
  return cleaned;
}

function emailValue(value) {
  const cleaned = text(value, 200);
  if (!cleaned) return '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) fail('Enter a valid email address');
  return cleaned;
}

function present(row, columns) {
  return {
    brandName: row.brand_name,
    tagline: row.tagline,
    location: row.location,
    email: row.email,
    phone: row.phone,
    legalName: row.legal_name,
    registration12a: row.registration_12a,
    registration80g: row.registration_80g,
    columns: columns.map((column) => ({
      id: column.id,
      title: column.title,
      links: (column.links || [])
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((link) => ({ id: link.id, label: link.label, href: link.href })),
    })),
  };
}

async function ensureFooter() {
  const existing = await SiteFooter.findOne();
  if (existing && (await FooterColumn.count())) return;
  await sequelize.transaction(async (transaction) => {
    let row = await SiteFooter.findOne({ transaction });
    if (!row) {
      row = await SiteFooter.create(
        {
          brand_name: defaults.brandName,
          tagline: defaults.tagline,
          location: defaults.location,
          email: defaults.email,
          phone: defaults.phone,
          legal_name: defaults.legalName,
          registration_12a: defaults.registration12a,
          registration_80g: defaults.registration80g,
        },
        { transaction }
      );
    }
    if (await FooterColumn.count({ transaction })) return;
    for (let columnIndex = 0; columnIndex < defaults.columns.length; columnIndex += 1) {
      const column = defaults.columns[columnIndex];
      const saved = await FooterColumn.create(
        { title: column.title, sort_order: columnIndex },
        { transaction }
      );
      for (let linkIndex = 0; linkIndex < column.links.length; linkIndex += 1) {
        const link = column.links[linkIndex];
        await FooterLink.create(
          {
            column_id: saved.id,
            label: link.label,
            href: link.href,
            sort_order: linkIndex,
          },
          { transaction }
        );
      }
    }
  });
}

async function readFooter() {
  await ensureFooter();
  const row = await SiteFooter.findOne();
  const columns = await FooterColumn.findAll({
    include: [{ model: FooterLink, as: 'links' }],
    order: [['sort_order', 'ASC']],
  });
  return present(row, columns);
}

function cleanFooter(body) {
  const columns = Array.isArray(body.columns) ? body.columns : null;
  if (!columns || !columns.length || columns.length > 4) {
    fail('Add between 1 and 4 link columns');
  }
  return {
    brandName: required(body.brandName, 120, 'Brand name'),
    tagline: text(body.tagline, 300),
    location: text(body.location, 200),
    email: emailValue(body.email),
    phone: text(body.phone, 40),
    legalName: required(body.legalName, 200, 'Legal name'),
    registration12a: text(body.registration12a, 200),
    registration80g: text(body.registration80g, 200),
    columns: columns.map((column) => {
      const links = Array.isArray(column.links) ? column.links : [];
      if (!links.length || links.length > 12) fail('Each column needs between 1 and 12 links');
      return {
        id: Number(column.id),
        title: required(column.title, 80, 'Column title'),
        links: links.map((link) => ({
          label: required(link.label, 120, 'Link label'),
          href: linkValue(link.href),
        })),
      };
    }),
  };
}

async function saveFooter(body) {
  const footer = cleanFooter(body);
  await sequelize.transaction(async (transaction) => {
    let row = await SiteFooter.findOne({ transaction });
    const fields = {
      brand_name: footer.brandName,
      tagline: footer.tagline,
      location: footer.location,
      email: footer.email,
      phone: footer.phone,
      legal_name: footer.legalName,
      registration_12a: footer.registration12a,
      registration_80g: footer.registration80g,
    };
    if (!row) row = await SiteFooter.create(fields, { transaction });
    else await row.update(fields, { transaction });

    const keep = footer.columns.map((column) => column.id).filter((id) => Number.isInteger(id) && id > 0);
    const removed = await FooterColumn.findAll({
      where: keep.length ? { id: { [Op.notIn]: keep } } : {},
      transaction,
    });
    const removedIds = removed.map((column) => column.id);
    if (removedIds.length) {
      await FooterLink.destroy({ where: { column_id: { [Op.in]: removedIds } }, transaction });
      await FooterColumn.destroy({ where: { id: { [Op.in]: removedIds } }, transaction });
    }

    for (let index = 0; index < footer.columns.length; index += 1) {
      const column = footer.columns[index];
      let saved;
      if (keep.includes(column.id)) {
        saved = await FooterColumn.findByPk(column.id, { transaction });
        if (!saved) fail('A footer column could not be found');
        await saved.update({ title: column.title, sort_order: index }, { transaction });
        await FooterLink.destroy({ where: { column_id: saved.id }, transaction });
      } else {
        saved = await FooterColumn.create(
          { title: column.title, sort_order: index },
          { transaction }
        );
      }
      for (let linkIndex = 0; linkIndex < column.links.length; linkIndex += 1) {
        const link = column.links[linkIndex];
        await FooterLink.create(
          {
            column_id: saved.id,
            label: link.label,
            href: link.href,
            sort_order: linkIndex,
          },
          { transaction }
        );
      }
    }
  });
  return readFooter();
}

module.exports = { readFooter, saveFooter };
