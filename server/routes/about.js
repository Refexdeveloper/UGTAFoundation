const router = require('express').Router();
const about = require('../controllers/about');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/about', about.getPublic);
router.get('/cms/about', ...canEdit, about.getAdmin);
router.put('/cms/about/hero', ...canEdit, about.saveHero);
router.put('/cms/about/story', ...canEdit, about.saveStory);
router.put('/cms/about/vision', ...canEdit, about.saveVision);
router.put('/cms/about/mission', ...canEdit, about.saveMission);
router.put('/cms/about/values', ...canEdit, about.saveValues);
router.put('/cms/about/details', ...canEdit, about.saveDetails);

module.exports = router;
