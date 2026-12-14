const Response = require('../helpers/response');
const donateStore = require('../services/donateStore');

async function sendDonate(admin, _req, res) {
  try {
    const data = await donateStore.readDonate(admin);
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load donate content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'Donate content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save donate content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = (req, res) => sendDonate(false, req, res);
exports.getAdmin = (req, res) => sendDonate(true, req, res);
exports.saveHero = saver(donateStore.saveHero);
exports.saveIntro = saver(donateStore.saveIntro);
exports.saveDirect = saver(donateStore.saveDirect);
exports.saveSupport = saver(donateStore.saveSupport);
exports.saveNotifications = saver(donateStore.saveNotifications);
