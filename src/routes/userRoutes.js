const router = require('express').Router();
const u = require('../controllers/userController');
const { authRequired } = require('../middleware/authMiddleware');
const { roleRequired } = require('../middleware/roleMiddleware');

router.get('/', authRequired, roleRequired('admin'), u.getAll);
router.get('/:id', authRequired, roleRequired('admin'), u.getById);
router.post('/', authRequired, roleRequired('admin'), u.create);
router.put('/:id', authRequired, roleRequired('admin'), u.updateById);
router.delete('/:id', authRequired, roleRequired('admin'), u.deleteById);

module.exports = router;
