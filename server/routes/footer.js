const router = require('express').Router();
const footer = require('../controllers/footer');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/footer', footer.getPublic);
router.get('/cms/footer', ...canEdit, footer.getAdmin);
router.put('/cms/footer', ...canEdit, footer.save);

module.exports = router;
