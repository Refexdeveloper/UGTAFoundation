const router = require('express').Router();
const contact = require('../controllers/contactPage');
const auth = require('../middlewares/auth');
const Type = require('../utils/userTypes');

const canEdit = [
  auth.authCheck,
  auth.authAllowTypes([Type.SuperAdmin, Type.Admin, Type.Editor]),
];

router.get('/contact-page', contact.getPublic);
router.get('/cms/contact', ...canEdit, contact.getAdmin);
router.put('/cms/contact/hero', ...canEdit, contact.saveHero);
router.put('/cms/contact/details', ...canEdit, contact.saveDetails);
router.put('/cms/contact/notifications', ...canEdit, contact.saveNotifications);

module.exports = router;
