const Response = require('../helpers/response');
const aboutStore = require('../services/aboutStore');

async function sendAbout(_req, res) {
  try {
    const data = await aboutStore.readAbout();
    return res.json({ success: true, data });
  } catch (error) {
    return Response.responseStatus(res, 500, 'Failed to load about content', {
      error: error.message,
    });
  }
}

function saver(save) {
  return async (req, res) => {
    try {
      const data = await save(req.body || {});
      return Response.responseStatus(res, 200, 'About content saved', data);
    } catch (error) {
      const status = error.status || 500;
      return Response.responseStatus(
        res,
        status,
        status === 400 ? error.message : 'Failed to save about content',
        status === 500 ? { error: error.message } : undefined
      );
    }
  };
}

exports.getPublic = sendAbout;
exports.getAdmin = sendAbout;
exports.saveHero = saver(aboutStore.saveHero);
exports.saveStory = saver(aboutStore.saveStory);
exports.saveVision = saver(aboutStore.saveVision);
exports.saveMission = saver(aboutStore.saveMission);
exports.saveValues = saver(aboutStore.saveValues);
exports.saveDetails = saver(aboutStore.saveDetails);
