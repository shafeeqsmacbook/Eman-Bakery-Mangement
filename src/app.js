const express = require('express');
const path = require('path');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const db = require('./store/db');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

db.seedProducts();

module.exports = app;
