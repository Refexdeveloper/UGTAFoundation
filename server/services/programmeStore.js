const { Op } = require('sequelize');
const {
  sequelize,
  ProgrammeArea,
  ProgrammeProject,
  ProgrammeMetric,
  ProgrammeSdg,
} = require('../models');
const defaults = require('../data/programmeDefaults');

const SLUGS = ['sustainability', 'education', 'healthcare'];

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

function imageValue(value, label) {
  const cleaned = text(value, 2000);
  if (!cleaned) fail(`${label} is required`);
  const ok =
    cleaned.startsWith('/') ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://');
  if (!ok) fail('Image URL must start with http://, https://, or /');
  return cleaned;
}

function iconValue(value, label) {
  const cleaned = text(value, 80) || 'ri-leaf-line';
  if (!/^ri-[a-z0-9-]+$/.test(cleaned)) fail(`${label} must be a Remix icon name, such as ri-leaf-line`);
  return cleaned;
}

function spaced(value, max) {
  const cleaned = String(value ?? '');
  if (cleaned.length > max) fail(`Text is longer than ${max} characters`);
  return cleaned;
}

function metricValue(metric, projectTitle) {
  const label = required(metric.label, 200, `A figure label on ${projectTitle}`);
  const prefix = spaced(metric.prefix, 40);
  const suffix = spaced(metric.suffix, 40);
  const display = text(metric.display, 120);
  if (display) return { label, prefix, suffix, value_to: null, display_text: display };
  const raw = metric.to;
  const number = typeof raw === 'number' ? raw : Number(String(raw ?? '').trim());
  if (!Number.isInteger(number) || number < 0 || number > 100000000) {
    fail(`Enter a whole number or a phrase for “${label}”`);
  }
  return { label, prefix, suffix, value_to: number, display_text: '' };
}

function presentMetric(row) {
  const metric = { id: row.id, label: row.label };
  if (row.prefix) metric.prefix = row.prefix;
  if (row.suffix) metric.suffix = row.suffix;
  if (row.display_text) metric.display = row.display_text;
  else if (row.value_to != null) metric.to = row.value_to;
  return metric;
}

function present(areas) {
  return {
    areas: areas.map((area) => ({
      id: area.slug,
      title: area.title,
      icon: area.icon,
      lead: area.lead,
      summary: area.summary,
      image: area.image_url,
      banner: {
        title: area.banner_title || '',
        body: area.banner_body || '',
        icon: area.banner_icon || 'ri-drop-line',
      },
      projects: (area.projects || [])
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((project) => ({
          id: project.id,
          title: project.title,
          place: project.place,
          tagline: project.tagline,
          body: project.body,
          icon: project.icon,
          image: project.image_url,
          metrics: (project.metrics || [])
            .slice()
            .sort((a, b) => a.sort_order - b.sort_order)
            .map(presentMetric),
          sdgs: (project.sdgs || [])
            .slice()
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((goal) => goal.sdg_id),
        })),
    })),
  };
}

async function seedArea(area, index, transaction) {
  const row = await ProgrammeArea.create(
    {
      slug: area.slug,
      title: area.title,
      icon: area.icon,
      lead: area.lead,
      summary: area.summary,
      image_url: area.image,
      banner_title: area.banner?.title || '',
      banner_body: area.banner?.body || '',
      banner_icon: area.banner?.icon || 'ri-drop-line',
      sort_order: index,
    },
    { transaction }
  );
  for (let projectIndex = 0; projectIndex < area.projects.length; projectIndex += 1) {
    const project = area.projects[projectIndex];
    const saved = await ProgrammeProject.create(
      {
        area_id: row.id,
        title: project.title,
        place: project.place,
        tagline: project.tagline,
        body: project.body,
        icon: project.icon,
        image_url: project.image,
        sort_order: projectIndex,
      },
      { transaction }
    );
    for (let metricIndex = 0; metricIndex < project.metrics.length; metricIndex += 1) {
      const metric = metricValue(project.metrics[metricIndex], project.title);
      await ProgrammeMetric.create(
        { project_id: saved.id, ...metric, sort_order: metricIndex },
        { transaction }
      );
    }
    for (let goalIndex = 0; goalIndex < project.sdgs.length; goalIndex += 1) {
      await ProgrammeSdg.create(
        { project_id: saved.id, sdg_id: project.sdgs[goalIndex], sort_order: goalIndex },
        { transaction }
      );
    }
  }
}

async function ensureProgrammes() {
  const count = await ProgrammeArea.count();
  if (count) return;
  await sequelize.transaction(async (transaction) => {
    const again = await ProgrammeArea.count({ transaction });
    if (again) return;
    for (let index = 0; index < defaults.length; index += 1) {
      await seedArea(defaults[index], index, transaction);
    }
  });
}

function includeAll() {
  return [
    {
      model: ProgrammeProject,
      as: 'projects',
      include: [
        { model: ProgrammeMetric, as: 'metrics' },
        { model: ProgrammeSdg, as: 'sdgs' },
      ],
    },
  ];
}

async function readProgrammes() {
  await ensureProgrammes();
  const areas = await ProgrammeArea.findAll({
    include: includeAll(),
    order: [['sort_order', 'ASC']],
  });
  return present(areas);
}

function cleanAreas(body) {
  const incoming = Array.isArray(body.areas) ? body.areas : null;
  if (!incoming || incoming.length !== SLUGS.length) fail('All three programme pages are required');
  return SLUGS.map((slug, index) => {
    const area = incoming.find((item) => item && item.id === slug);
    if (!area) fail('Sustainability, Education, and Healthcare are all required');
    const projects = Array.isArray(area.projects) ? area.projects : [];
    if (projects.length > 24) fail('Each programme can have up to 24 projects');
    const title = text(area.title, 200);
    return {
      slug,
      sortOrder: index,
      title,
      icon: iconValue(area.icon, 'Page icon'),
      lead: text(area.lead, 500),
      summary: required(area.summary, 4000, 'Introduction'),
      image: imageValue(area.image, 'Hero image'),
      bannerTitle: text(area.banner?.title, 200),
      bannerBody: text(area.banner?.body, 4000),
      bannerIcon: iconValue(area.banner?.icon, 'Banner icon'),
      projects: projects.map((project) => {
        const projectTitle = text(project.title, 200);
        const projectLabel = projectTitle || 'this project';
        const metrics = Array.isArray(project.metrics) ? project.metrics : [];
        const sdgs = Array.isArray(project.sdgs) ? project.sdgs : [];
        if (metrics.length > 12) fail(`“${projectLabel}” can have up to 12 figures`);
        if (sdgs.length > 17) fail(`“${projectLabel}” has too many SDG icons`);
        const goalIds = [];
        sdgs.forEach((goal) => {
          const id = Number(goal);
          if (!Number.isInteger(id) || id < 1 || id > 17) fail('Choose an SDG from 1 to 17');
          if (!goalIds.includes(id)) goalIds.push(id);
        });
        return {
          id: Number(project.id),
          title: projectTitle,
          place: text(project.place, 160),
          tagline: text(project.tagline, 300),
          body: required(project.body, 8000, `Description for ${projectLabel}`),
          icon: iconValue(project.icon, 'Project icon'),
          image: imageValue(project.image, `Image for ${projectLabel}`),
          metrics: metrics.map((metric) => metricValue(metric, projectLabel)),
          sdgs: goalIds,
        };
      }),
    };
  });
}

async function replaceChildren(projectId, project, transaction) {
  await ProgrammeMetric.destroy({ where: { project_id: projectId }, transaction });
  await ProgrammeSdg.destroy({ where: { project_id: projectId }, transaction });
  for (let index = 0; index < project.metrics.length; index += 1) {
    await ProgrammeMetric.create(
      { project_id: projectId, ...project.metrics[index], sort_order: index },
      { transaction }
    );
  }
  for (let index = 0; index < project.sdgs.length; index += 1) {
    await ProgrammeSdg.create(
      { project_id: projectId, sdg_id: project.sdgs[index], sort_order: index },
      { transaction }
    );
  }
}

async function saveProgrammes(body) {
  const areas = cleanAreas(body);
  await sequelize.transaction(async (transaction) => {
    for (const area of areas) {
      let row = await ProgrammeArea.findOne({ where: { slug: area.slug }, transaction });
      const fields = {
        title: area.title,
        icon: area.icon,
        lead: area.lead,
        summary: area.summary,
        image_url: area.image,
        banner_title: area.bannerTitle,
        banner_body: area.bannerBody,
        banner_icon: area.bannerIcon,
        sort_order: area.sortOrder,
      };
      if (!row) row = await ProgrammeArea.create({ slug: area.slug, ...fields }, { transaction });
      else await row.update(fields, { transaction });

      const existing = await ProgrammeProject.findAll({
        where: { area_id: row.id },
        transaction,
      });
      const keep = area.projects
        .map((project) => project.id)
        .filter((id) => Number.isInteger(id) && id > 0);
      const remove = existing.map((item) => item.id).filter((id) => !keep.includes(id));
      if (remove.length) {
        await ProgrammeMetric.destroy({ where: { project_id: { [Op.in]: remove } }, transaction });
        await ProgrammeSdg.destroy({ where: { project_id: { [Op.in]: remove } }, transaction });
        await ProgrammeProject.destroy({ where: { id: { [Op.in]: remove } }, transaction });
      }

      for (let index = 0; index < area.projects.length; index += 1) {
        const project = area.projects[index];
        const fieldsForProject = {
          title: project.title,
          place: project.place,
          tagline: project.tagline,
          body: project.body,
          icon: project.icon,
          image_url: project.image,
          sort_order: index,
        };
        const owned = existing.find((item) => item.id === project.id);
        let savedId = project.id;
        if (owned && keep.includes(project.id)) {
          await ProgrammeProject.update(fieldsForProject, {
            where: { id: project.id, area_id: row.id },
            transaction,
          });
        } else {
          const created = await ProgrammeProject.create(
            { area_id: row.id, ...fieldsForProject },
            { transaction }
          );
          savedId = created.id;
        }
        await replaceChildren(savedId, project, transaction);
      }
    }
  });
  return readProgrammes();
}

module.exports = { readProgrammes, saveProgrammes };
