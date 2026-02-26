const { Router } = require('express');
const db = require('../store/db');

const router = Router();

router.get('/', (_req, res) => {
  res.json(db.getAllProducts());
});

router.get('/:id', (req, res) => {
  const product = db.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

router.post('/', (req, res) => {
  const { name, price, category, stock } = req.body;
  if (!name || price === null || price === undefined || !category) {
    return res.status(400).json({ error: 'name, price, and category are required' });
  }
  const product = db.createProduct({ name, price: Number(price), category, stock: Number(stock) || 0 });
  res.status(201).json(product);
});

router.put('/:id', (req, res) => {
  const updated = db.updateProduct(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Product not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const deleted = db.deleteProduct(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Product not found' });
  res.status(204).send();
});

module.exports = router;
