require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const history = require('connect-history-api-fallback');
const { sequelize } = require('./models');

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader(
    'Content-Security-Policy',
    "frame-ancestors 'self'; object-src 'none'; base-uri 'self'"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()'
  );
  if (req.secure || process.env.NODE_ENV === 'production') {
    res.setHeader(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains'
    );
  }
  next();
});

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'UGTA Foundation API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/users'));
app.use('/api', require('./routes/cms'));
app.use('/api', require('./routes/home'));
app.use('/api', require('./routes/about'));
app.use('/api', require('./routes/impact'));
app.use('/api', require('./routes/reports'));
app.use('/api', require('./routes/contactPage'));
app.use('/api', require('./routes/donate'));
app.use('/api', require('./routes/legal'));
app.use('/api', require('./routes/header'));
app.use('/api', require('./routes/gallery'));
app.use('/api', require('./routes/programmes'));
app.use('/api', require('./routes/footer'));
app.use('/api', require('./routes/uploads'));
app.use('/api', require('./routes/mail'));
app.use('/api', require('./routes/captcha'));
app.use('/api', require('./routes/donations'));
app.use('/api', require('./routes/contact'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(history());
app.use(express.static(path.join(__dirname, '../client/out')));
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  res.sendFile(path.join(__dirname, '../client/out', 'index.html'), (err) => {
    if (err) next();
  });
});

const PORT = process.env.APP_PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established (ugta_foundation).');
    await sequelize.sync();
    const query = sequelize.getQueryInterface();
    const { DataTypes } = require('sequelize');
    for (const table of [
      'home_hero_images',
      'home_programme_cards',
      'home_support_cards',
      'home_ctas',
    ]) {
      const columns = await query.describeTable(table);
      if (!columns.object_position) {
        await query.addColumn(table, 'object_position', {
          type: DataTypes.STRING(20),
          allowNull: false,
          defaultValue: 'center',
        });
      }
    }
    console.log('Database models synced.');

    app.listen(PORT, () => {
      console.log(`UGTA Foundation server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

start();
