const Response = require('../helpers/response');
const legalStore = require('../services/legalStore');

async function sendLegal(req, res) {
  try {
    const data = await legalStore.readLegal(req.params.slug);
    return res.json({ success: true, data });
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(res, status, status === 400 ? error.message : 'Failed to load page content', {
      error: status === 500 ? error.message : undefined,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.params.slug, req.body || {});
      return Response.responseStatus(res, 200, 'Page content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save page content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendLegal;
exports.getAdmin = sendLegal;
exports.saveHero = saver(legalStore.saveHero);
exports.saveBody = saver(legalStore.saveBody);
