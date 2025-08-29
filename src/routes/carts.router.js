const express = require('express');
const ProductManager = require('../managers/ProductManager');
const CartManager = require('../managers/CartManager');

const router = express.Router();
const pm = new ProductManager('products.json');
const cm = new CartManager('carts.json', pm);

router.post('/', async (req, res, next) => {
  try {
    const cart = await cm.createCart();
    res.status(201).json({ status: 'success', data: cart });
  } catch (err) { next(err); }
});

router.get('/:cid', async (req, res, next) => {
  try {
    const cart = await cm.getById(req.params.cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json({ status: 'success', data: cart.products });
  } catch (err) { next(err); }
});

router.post('/:cid/product/:pid', async (req, res, next) => {
  try {
    const qty = Number(req.body?.quantity) || 1;
    const cart = await cm.addProductToCart(req.params.cid, req.params.pid, qty);
    res.status(201).json({ status: 'success', data: cart });
  } catch (err) { next(err); }
});

module.exports = router;
