const router = require('express').Router();
const p = require('../controllers/productController');
const { authRequired } = require('../middleware/authMiddleware');
const { roleRequired } = require('../middleware/roleMiddleware');

router.get('/', p.getAll);
router.get('/:id', p.getById);

router.post('/', authRequired, roleRequired('admin'), p.create);
router.put('/:id', authRequired, roleRequired('admin'), p.updateById);
router.delete('/:id', authRequired, roleRequired('admin'), p.deleteById);

module.exports = router;
