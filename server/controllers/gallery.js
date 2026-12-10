const Response = require('../helpers/response');
const galleryStore = require('../services/galleryStore');

async function sendGallery(_req, res) {
  try {
    const data = await galleryStore.readGallery();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load gallery', { error: error.message });
  }
}

async function save(req, res) {
  try {
    const data = await galleryStore.saveGallery(req.body || {});
    return Response.responseStatus(res, 200, 'Gallery saved', data);
  } catch (error) {
    const status = error.status || 500;
    return Response.responseStatus(
      res,
      status,
      status === 400 ? error.message : 'Failed to save gallery',
      status === 500 ? { error: error.message } : undefined
    );
  }
}

exports.getPublic = sendGallery;
exports.getAdmin = sendGallery;
exports.save = save;
