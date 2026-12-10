const router = require('express').Router();
const programmes = require('../controllers/programmes');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/programmes', programmes.getPublic);
router.get('/cms/programmes', ...canEdit, programmes.getAdmin);
router.put('/cms/programmes', ...canEdit, programmes.save);

module.exports = router;
