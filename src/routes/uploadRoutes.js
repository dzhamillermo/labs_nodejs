const router = require('express').Router();
const uploadController = require('../controllers/uploadController');

router.post('/', uploadController.uploadMiddleware, uploadController.uploadFile);

module.exports = router;
