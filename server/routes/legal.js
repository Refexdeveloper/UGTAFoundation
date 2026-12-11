const router = require('express').Router();
const legal = require('../controllers/legal');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/legal/:slug', legal.getPublic);
router.get('/cms/legal/:slug', ...canEdit, legal.getAdmin);
router.put('/cms/legal/:slug/hero', ...canEdit, legal.saveHero);
router.put('/cms/legal/:slug/body', ...canEdit, legal.saveBody);

module.exports = router;
