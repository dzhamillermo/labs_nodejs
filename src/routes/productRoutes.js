const router = require('express').Router();
const p = require('../controllers/productController');
const { authRequired } = require('../middleware/authMiddleware');

router.get('/', p.getAll);
router.get('/:id', p.getById);

router.post('/', authRequired, p.create);
router.put('/:id', authRequired, p.updateById);
router.delete('/:id', authRequired, p.deleteById);

module.exports = router;
