const router = require('express').Router();
const c = require('../controllers/categoryController');
const { authRequired } = require('../middleware/authMiddleware');
const { roleRequired } = require('../middleware/roleMiddleware');

router.get('/', c.getAll);
router.get('/:id', c.getById);

router.post('/', authRequired, roleRequired('admin'), c.create);
router.put('/:id', authRequired, roleRequired('admin'), c.updateById);
router.delete('/:id', authRequired, roleRequired('admin'), c.deleteById);

module.exports = router;
