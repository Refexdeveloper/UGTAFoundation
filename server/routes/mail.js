const router = require('express').Router();
const mail = require('../controllers/mail');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canManage = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin]),
];

router.get('/cms/mail', ...canManage, mail.getAdmin);
router.put('/cms/mail', ...canManage, mail.save);

module.exports = router;
