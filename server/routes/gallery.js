const router = require('express').Router();
const gallery = require('../controllers/gallery');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/gallery', gallery.getPublic);
router.get('/cms/gallery', ...canEdit, gallery.getAdmin);
router.put('/cms/gallery', ...canEdit, gallery.save);

module.exports = router;
