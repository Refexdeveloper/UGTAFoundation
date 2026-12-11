const Response = require('../helpers/response');
const reportStore = require('../services/reportStore');

async function sendReports(_req, res) {
  try {
    const data = await reportStore.readReports();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load reports content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'Reports content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save reports content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendReports;
exports.getAdmin = sendReports;
exports.saveHero = saver(reportStore.saveHero);
exports.saveIntro = saver(reportStore.saveIntro);
exports.saveDocuments = saver(reportStore.saveDocuments);
