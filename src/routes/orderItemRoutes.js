const router = require('express').Router();
const oi = require('../controllers/orderItemController');
const { authRequired } = require('../middleware/authMiddleware');

router.get('/', oi.getAll);
router.get('/:id', oi.getById);

router.post('/', authRequired, oi.create);
router.put('/:id', authRequired, oi.updateById);
router.delete('/:id', authRequired, oi.deleteById);

module.exports = router;
