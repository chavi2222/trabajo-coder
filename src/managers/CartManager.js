const fs = require('fs').promises;
const path = require('path');
const { randomUUID } = require('crypto');
const { ensureFile } = require('../utils/fileHelpers');

class CartManager {
  constructor(fileName, productManager) {
    this.filePath = path.resolve(__dirname, '..', 'data', fileName);
    this.pm = productManager;
  }

  async _read() {
    await ensureFile(this.filePath);
    const data = await fs.readFile(this.filePath, 'utf-8');
    return data ? JSON.parse(data) : [];
  }

  async _write(list) {
    await ensureFile(this.filePath);
    await fs.writeFile(this.filePath, JSON.stringify(list, null, 2));
  }

  async createCart() {
    const list = await this._read();
    const newCart = { id: randomUUID(), products: [] };
    list.push(newCart);
    await this._write(list);
    return newCart;
  }

  async getById(cid) {
    const list = await this._read();
    return list.find(c => c.id === String(cid)) || null;
  }

  async addProductToCart(cid, pid, qty = 1) {
    const list = await this._read();
    const idx = list.findIndex(c => c.id === String(cid));
    if (idx === -1) throw new Error('Carrito no encontrado');

    const exists = await this.pm.getById(pid);
    if (!exists) throw new Error('Producto inexistente');

    const cart = list[idx];
    const current = cart.products.find(p => p.product === String(pid));
    if (current) {
      current.quantity += Number(qty);
    } else {
      cart.products.push({ product: String(pid), quantity: Number(qty) || 1 });
    }

    list[idx] = cart;
    await this._write(list);
    return cart;
  }
}

module.exports = CartManager;
