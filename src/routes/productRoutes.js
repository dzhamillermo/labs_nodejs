const router = require('express').Router();
const p = require('../controllers/productController');

router.get('/', p.getAll);
router.get('/:id', p.getById);
router.post('/', p.create);
router.put('/:id', p.updateById);
router.delete('/:id', p.deleteById);

module.exports = router;
