const fs = require('fs').promises;
const path = require('path');
const { randomUUID } = require('crypto');
const { ensureFile } = require('../utils/fileHelpers');

class ProductManager {
  constructor(fileName) {
    this.filePath = path.resolve(__dirname, '..', 'data', fileName);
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

  _validateProductPayload(payload) {
    const required = ['title', 'description', 'code', 'price', 'status', 'stock', 'category'];
    for (const key of required) {
      if (payload[key] === undefined) throw new Error(`Falta el campo requerido: ${key}`);
    }
    if (payload.thumbnails && !Array.isArray(payload.thumbnails)) {
      throw new Error('thumbnails debe ser un Array de Strings');
    }
  }

  async getAll() {
    return this._read();
  }

  async getById(id) {
    const list = await this._read();
    return list.find(p => p.id === String(id)) || null;
  }

  async addProduct(payload) {
    this._validateProductPayload(payload);
    const list = await this._read();

    const product = {
      id: randomUUID(),
      title: String(payload.title),
      description: String(payload.description),
      code: String(payload.code),
      price: Number(payload.price),
      status: Boolean(payload.status),
      stock: Number(payload.stock),
      category: String(payload.category),
      thumbnails: Array.isArray(payload.thumbnails) ? payload.thumbnails : []
    };

    list.push(product);
    await this._write(list);
    return product;
  }

  async updateProduct(id, updates) {
    const list = await this._read();
    const idx = list.findIndex(p => p.id === String(id));
    if (idx === -1) throw new Error('Producto no encontrado');

    if ('id' in updates) delete updates.id;
    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.stock !== undefined) updates.stock = Number(updates.stock);
    if (updates.status !== undefined) updates.status = Boolean(updates.status);
    if (updates.thumbnails !== undefined && !Array.isArray(updates.thumbnails)) {
      throw new Error('thumbnails debe ser un Array de Strings');
    }

    const updated = { ...list[idx], ...updates };
    list[idx] = updated;
    await this._write(list);
    return updated;
  }

  async deleteProduct(id) {
    const list = await this._read();
    const idx = list.findIndex(p => p.id === String(id));
    if (idx === -1) throw new Error('Producto no encontrado');
    const [removed] = list.splice(idx, 1);
    await this._write(list);
    return removed;
  }
}

module.exports = ProductManager;
