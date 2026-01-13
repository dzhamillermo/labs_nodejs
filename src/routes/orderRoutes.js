const router = require('express').Router();
const o = require('../controllers/orderController');
const { authRequired } = require('../middleware/authMiddleware');

router.get('/my', authRequired, o.getMyOrders);
router.get('/:id/items', authRequired, o.getOrderItems);

router.get('/', o.getAll);
router.get('/:id', o.getById);
router.post('/', authRequired, o.create);
router.put('/:id', authRequired, o.updateById);
router.delete('/:id', authRequired, o.deleteById);

module.exports = router;
