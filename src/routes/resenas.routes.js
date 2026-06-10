const express = require('express');
const router = express.Router();
const { getAll, getByProducto, create, update, remove } = require('../controllers/resenas.controller');

router.get('/', getAll);
router.get('/producto/:producto_id', getByProducto);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;