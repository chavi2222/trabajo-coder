const express = require('express');
const ProductManager = require('../managers/ProductManager');

const router = express.Router();
const pm = new ProductManager('products.json');

router.get('/', async (req, res, next) => {
  try {
    const products = await pm.getAll();
    res.json({ status: 'success', data: products });
  } catch (err) { next(err); }
});

router.get('/:pid', async (req, res, next) => {
  try {
    const prod = await pm.getById(req.params.pid);
    if (!prod) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    res.json({ status: 'success', data: prod });
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const created = await pm.addProduct(req.body);
    res.status(201).json({ status: 'success', data: created });
  } catch (err) { next(err); }
});

router.put('/:pid', async (req, res, next) => {
  try {
    const updated = await pm.updateProduct(req.params.pid, req.body);
    res.json({ status: 'success', data: updated });
  } catch (err) { next(err); }
});

router.delete('/:pid', async (req, res, next) => {
  try {
    const removed = await pm.deleteProduct(req.params.pid);
    res.json({ status: 'success', data: removed });
  } catch (err) { next(err); }
});

module.exports = router;
