const fs = require('fs');
const path = require('path');
const router = require('express').Router();
const multer = require('multer');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const imageDir = path.join(__dirname, '../../uploads/images');
fs.mkdirSync(imageDir, { recursive: true });

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const allowedExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, imageDir),
  filename: (_req, file, callback) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, path.extname(file.originalname))
      .replace(/\.\./g, '')
      .replace(/[^a-zA-Z0-9 ._()\-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 80) || 'image';
    callback(null, `${base}-${Date.now()}-${Math.floor(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedTypes.has(file.mimetype) || !allowedExt.has(ext)) {
      callback(new Error('Only JPG, PNG, WEBP, and GIF images can be uploaded'));
      return;
    }
    callback(null, true);
  },
});

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.post('/cms/uploads/image', ...canEdit, (req, res) => {
  upload.single('image')(req, res, (error) => {
    if (error) {
      const message =
        error.code === 'LIMIT_FILE_SIZE'
          ? 'Image must be 8 MB or smaller'
          : error.message || 'Upload failed';
      return res.status(400).json({ success: false, message });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Choose an image to upload' });
    }
    return res.json({
      success: true,
      url: `/uploads/images/${req.file.filename}`,
    });
  });
});

module.exports = router;
