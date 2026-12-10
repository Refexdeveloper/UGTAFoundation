const Response = require('../helpers/response');
const footerStore = require('../services/footerStore');

async function sendFooter(_req, res) {
  try {
    const data = await footerStore.readFooter();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load footer', { error: error.message });
  }
}

async function save(req, res) {
  try {
    const data = await footerStore.saveFooter(req.body || {});
    return Response.responseStatus(res, 200, 'Footer saved', data);
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(
      res,
      status,
      status === 400 ? error.message : 'Failed to save footer',
      status === 500 ? { error: error.message } : undefined
    );
  }
}

exports.getPublic = sendFooter;
exports.getAdmin = sendFooter;
exports.save = save;
