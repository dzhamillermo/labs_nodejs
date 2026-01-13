const router = require('express').Router();
const u = require('../controllers/userController');
const { authRequired } = require('../middleware/authMiddleware');

router.get('/', authRequired, u.getAll);
router.get('/:id', authRequired, u.getById);

router.post('/', authRequired, u.create);
router.put('/:id', authRequired, u.updateById);
router.delete('/:id', authRequired, u.deleteById);

module.exports = router;
