const express = require('express');
const rateLimit = require('express-rate-limit');
const { createCaptcha } = require('../services/captcha');

const router = express.Router();

const captchaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many captcha requests. Please try again later.' },
});

router.get('/captcha', captchaLimiter, (_req, res) => {
  const captcha = createCaptcha();
  return res.json({ success: true, data: captcha });
});

module.exports = router;
