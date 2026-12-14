const express = require('express');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const { Donation } = require('../models');
const { sendDonationEmail } = require('../services/email');
const { notificationEmails } = require('../services/donateStore');
const { verifyCaptcha } = require('../services/captcha');

const router = express.Router();

const STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const donationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions. Please try again later.',
  },
});

const noHtml = (value) => {
  if (/[<>]|javascript\s*:|on\w+\s*=/i.test(String(value || ''))) {
    throw new Error('HTML tags and script content are not allowed');
  }
  return true;
};

router.post(
  '/donations',
  donationLimiter,
  [
    body('amount')
      .isInt({ min: 100, max: 10000000 })
      .withMessage('Enter an amount between ₹100 and ₹1,00,00,000'),
    body('name')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Enter your full name')
      .matches(/^[\p{L}\p{M}\s'.-]+$/u)
      .withMessage('Name contains invalid characters')
      .custom(noHtml),
    body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail().custom(noHtml),
    body('phone')
      .trim()
      .custom((value) => {
        noHtml(value);
        const digits = String(value).replace(/\D/g, '');
        const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
        if (!/^[6-9]\d{9}$/.test(local)) {
          throw new Error('Enter a valid 10-digit mobile number');
        }
        return true;
      }),
    body('dob')
      .optional({ checkFalsy: true })
      .isISO8601({ strict: true })
      .withMessage('Enter a valid date of birth')
      .custom((value) => {
        const date = new Date(`${value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (Number.isNaN(date.getTime()) || date > today || date.getFullYear() < 1900) {
          throw new Error('Enter a valid date of birth');
        }
        return true;
      }),
    body('pan')
      .optional({ checkFalsy: true })
      .trim()
      .toUpperCase()
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/)
      .withMessage('Enter a valid PAN'),
    body('state').trim().isIn(STATES).withMessage('Select a state'),
    body('city').trim().isLength({ min: 2, max: 80 }).withMessage('Enter your city').custom(noHtml),
    body('address').trim().isLength({ min: 5, max: 300 }).withMessage('Enter your address').custom(noHtml),
    body('pincode')
      .trim()
      .matches(/^[1-9][0-9]{5}$/)
      .withMessage('Enter a valid 6-digit pincode'),
    body('consent').custom((value) => value === true).withMessage('Please confirm that we may contact you'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const first = errors.array()[0];
      return res.status(400).json({
        success: false,
        message: first?.msg || 'Validation failed',
        field: first?.path,
      });
    }

    const phoneDigits = String(req.body.phone).replace(/\D/g, '');
    const phone = phoneDigits.length === 12 && phoneDigits.startsWith('91') ? phoneDigits.slice(2) : phoneDigits;
    const record = {
      amount: Number(req.body.amount),
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      phone,
      dob: req.body.dob || null,
      pan: req.body.pan ? String(req.body.pan).trim().toUpperCase() : null,
      country: 'India',
      state: String(req.body.state).trim(),
      city: String(req.body.city).trim(),
      address: String(req.body.address).trim(),
      pincode: String(req.body.pincode).trim(),
      consent: true,
    };

    if (!verifyCaptcha(req.body.captchaId, req.body.captchaAnswer)) {
      return res.status(400).json({
        success: false,
        message: 'Enter the characters shown in the image',
      });
    }

    try {
      await Donation.create(record);
      await sendDonationEmail(record, await notificationEmails());
      return res.status(200).json({
        success: true,
        message: 'Contribution details received',
      });
    } catch (err) {
      console.error('Donation form error:', err.message);
      return res.status(500).json({
        success: false,
        message: 'We could not save your details. Please try again later.',
      });
    }
  }
);

module.exports = router;
