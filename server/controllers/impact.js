const Response = require('../helpers/response');
const impactStore = require('../services/impactStore');

async function sendImpact(_req, res) {
  try {
    const data = await impactStore.readImpact();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load impact content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'Impact content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save impact content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendImpact;
exports.getAdmin = sendImpact;
exports.saveHero = saver(impactStore.saveHero);
exports.saveGlance = saver(impactStore.saveGlance);
exports.saveFigures = saver(impactStore.saveFigures);
exports.saveSdgs = saver(impactStore.saveSdgs);
