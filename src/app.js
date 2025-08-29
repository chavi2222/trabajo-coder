const express = require('express');
const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');

const app = express();

app.use(express.json());
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// 404 genérico
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Ruta no encontrada' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('❌ ERROR:', err);
  res.status(500).json({ status: 'error', message: err.message || 'Error interno' });
});

const PORT = 8080; // la consigna pide 8080
app.listen(PORT, () => {
  console.log(`✅ Server listo en http://localhost:${PORT}`);
});
