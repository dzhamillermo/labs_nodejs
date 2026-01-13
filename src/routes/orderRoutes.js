const router = require('express').Router();
const o = require('../controllers/orderController');
const { authRequired } = require('../middleware/authMiddleware');
const { roleRequired } = require('../middleware/roleMiddleware');

router.get('/my', authRequired, o.getMyOrders);
router.get('/:id/items', authRequired, o.getOrderItems);

router.get('/', authRequired, roleRequired('admin'), o.getAll);
router.get('/:id', authRequired, roleRequired('admin'), o.getById);
router.post('/', authRequired, o.create);
router.put('/:id', authRequired, roleRequired('admin'), o.updateById);
router.delete('/:id', authRequired, roleRequired('admin'), o.deleteById);

module.exports = router;
