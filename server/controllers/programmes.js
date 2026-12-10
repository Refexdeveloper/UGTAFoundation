const Response = require('../helpers/response');
const programmeStore = require('../services/programmeStore');

async function sendProgrammes(_req, res) {
  try {
    const data = await programmeStore.readProgrammes();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load programmes', { error: error.message });
  }
}

async function save(req, res) {
  try {
    const data = await programmeStore.saveProgrammes(req.body || {});
    return Response.responseStatus(res, 200, 'Programmes saved', data);
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(
      res,
      status,
      status === 400 ? error.message : 'Failed to save programmes',
      status === 500 ? { error: error.message } : undefined
    );
  }
}

exports.getPublic = sendProgrammes;
exports.getAdmin = sendProgrammes;
exports.save = save;
