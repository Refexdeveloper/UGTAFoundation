const router = require('express').Router();
const impact = require('../controllers/impact');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/impact', impact.getPublic);
router.get('/cms/impact', ...canEdit, impact.getAdmin);
router.put('/cms/impact/hero', ...canEdit, impact.saveHero);
router.put('/cms/impact/glance', ...canEdit, impact.saveGlance);
router.put('/cms/impact/figures', ...canEdit, impact.saveFigures);
router.put('/cms/impact/sdgs', ...canEdit, impact.saveSdgs);

module.exports = router;
