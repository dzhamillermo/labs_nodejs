const router = require('express').Router();
const auth = require('../controllers/authController');
const { authRequired } = require('../middleware/authMiddleware');

router.post('/register', auth.register);
router.get('/verify', auth.verifyEmail);

router.post('/login', auth.login);
router.get('/me', authRequired, auth.me);

router.post('/request-reset', auth.requestReset);
router.post('/reset-password', auth.resetPassword);

module.exports = router;