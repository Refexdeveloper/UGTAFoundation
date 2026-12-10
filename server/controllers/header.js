const Response = require('../helpers/response');
const headerStore = require('../services/headerStore');

async function sendHeader(_req, res) {
  try {
    const data = await headerStore.readHeader();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load header', { error: error.message });
  }
}

async function save(req, res) {
  try {
    const data = await headerStore.saveHeader(req.body || {});
    return Response.responseStatus(res, 200, 'Header saved', data);
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(
      res,
      status,
      status === 400 ? error.message : 'Failed to save header',
      status === 500 ? { error: error.message } : undefined
    );
  }
}

exports.getPublic = sendHeader;
exports.getAdmin = sendHeader;
exports.save = save;
