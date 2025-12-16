const router = require('express').Router();
const c = require('../controllers/categoryController');

router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.updateById);
router.delete('/:id', c.deleteById);

module.exports = router;
