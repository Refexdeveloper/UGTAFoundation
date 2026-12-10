/**
 * Create home-page tables and insert the current website copy
 * when those tables are still empty.
 */
require('dotenv').config();
const { sequelize } = require('../models');
const { ensureHome } = require('../services/homeStore');

async function main() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await ensureHome();
    console.log('Home page content is ready in MySQL.');
    await sequelize.close();
  } catch (error) {
    console.error('Home seed failed:', error.message);
    process.exit(1);
  }
}

main();
