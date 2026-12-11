const router = require('express').Router();
const reports = require('../controllers/reports');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/reports', reports.getPublic);
router.get('/cms/reports', ...canEdit, reports.getAdmin);
router.put('/cms/reports/hero', ...canEdit, reports.saveHero);
router.put('/cms/reports/intro', ...canEdit, reports.saveIntro);
router.put('/cms/reports/documents', ...canEdit, reports.saveDocuments);

module.exports = router;
