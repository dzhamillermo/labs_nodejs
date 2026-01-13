const router = require('express').Router();
const r = require('../controllers/reviewController');
const { authRequired } = require('../middleware/authMiddleware');

router.get('/', r.getAll);
router.get('/:id', r.getById);

router.post('/', authRequired, r.create);
router.put('/:id', authRequired, r.updateById);
router.delete('/:id', authRequired, r.deleteById);

module.exports = router;
