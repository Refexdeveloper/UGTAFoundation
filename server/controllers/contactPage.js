const Response = require('../helpers/response');
const contactStore = require('../services/contactStore');

async function sendContact(_req, res) {
  try {
    const data = await contactStore.readContact();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load contact content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'Contact content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save contact content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendContact;
exports.getAdmin = sendContact;
exports.saveHero = saver(contactStore.saveHero);
exports.saveDetails = saver(contactStore.saveDetails);
