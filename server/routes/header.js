const router = require('express').Router();
const header = require('../controllers/header');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/header', header.getPublic);
router.get('/cms/header', ...canEdit, header.getAdmin);
router.put('/cms/header', ...canEdit, header.save);

module.exports = router;
