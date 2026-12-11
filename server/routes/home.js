const router = require('express').Router();
const home = require('../controllers/home');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/home', home.getPublic);
router.get('/cms/home', ...canEdit, home.getAdmin);
router.put('/cms/home/hero', ...canEdit, home.saveHero);
router.put('/cms/home/about', ...canEdit, home.saveAbout);
router.put('/cms/home/impact', ...canEdit, home.saveImpact);
router.put('/cms/home/programmes', ...canEdit, home.saveProgrammes);
router.put('/cms/home/support', ...canEdit, home.saveSupport);
router.put('/cms/home/sdgs', ...canEdit, home.saveSdgs);
router.put('/cms/home/cta', ...canEdit, home.saveCta);

module.exports = router;
