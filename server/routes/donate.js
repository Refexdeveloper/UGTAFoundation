const router = require('express').Router();
const donate = require('../controllers/donate');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/donate', donate.getPublic);
router.get('/cms/donate', ...canEdit, donate.getAdmin);
router.put('/cms/donate/hero', ...canEdit, donate.saveHero);
router.put('/cms/donate/intro', ...canEdit, donate.saveIntro);
router.put('/cms/donate/direct', ...canEdit, donate.saveDirect);
router.put('/cms/donate/support', ...canEdit, donate.saveSupport);
router.put('/cms/donate/notifications', ...canEdit, donate.saveNotifications);

module.exports = router;
