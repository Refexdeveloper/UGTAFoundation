const Response = require('../helpers/response');
const mailSettings = require('../services/mailSettings');

async function getAdmin(_req, res) {
  try {
    const data = await mailSettings.readSettings();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load mail settings', { error: error.message });
  }
}

async function save(req, res) {
  try {
    const data = await mailSettings.saveSettings(req.body || {});
    return Response.responseStatus(res, 200, 'Mail settings saved', data);
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(
      res,
      status,
      status === 400 ? error.message : 'Failed to save mail settings',
      status === 500 ? { error: error.message } : undefined
    );
  }
}

exports.getAdmin = getAdmin;
exports.save = save;
