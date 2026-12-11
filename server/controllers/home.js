const Response = require('../helpers/response');
const homeStore = require('../services/homeStore');

async function sendHome(_req, res) {
  try {
    const data = await homeStore.readHome();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load home content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'Home content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save home content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendHome;
exports.getAdmin = sendHome;
exports.saveHero = saver(homeStore.saveHero);
exports.saveAbout = saver(homeStore.saveAbout);
exports.saveImpact = saver(homeStore.saveImpact);
exports.saveProgrammes = saver(homeStore.saveProgrammes);
exports.saveSupport = saver(homeStore.saveSupport);
exports.saveSdgs = saver(homeStore.saveSdgs);
exports.saveCta = saver(homeStore.saveCta);
