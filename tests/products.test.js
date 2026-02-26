const request = require('supertest');
const app = require('../src/app');
const db = require('../src/store/db');

beforeEach(() => {
  db.resetStore();
  db.seedProducts();
});

describe('GET /api/health', () => {
  it('returns ok status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/products', () => {
  it('returns seeded products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(5);
  });
});

describe('POST /api/products', () => {
  it('creates a new product', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Muffin', price: 3.00, category: 'pastry', stock: 20 });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Muffin');
    expect(res.body.id).toBeDefined();
  });

  it('rejects product without name', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ price: 3.00, category: 'pastry' });
    expect(res.status).toBe(400);
  });
});

describe('PUT /api/products/:id', () => {
  it('updates an existing product', async () => {
    const products = await request(app).get('/api/products');
    const id = products.body[0].id;
    const res = await request(app)
      .put(`/api/products/${id}`)
      .send({ price: 5.00 });
    expect(res.status).toBe(200);
    expect(res.body.price).toBe(5.00);
  });

  it('returns 404 for unknown product', async () => {
    const res = await request(app)
      .put('/api/products/nonexistent')
      .send({ price: 5.00 });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/products/:id', () => {
  it('deletes a product', async () => {
    const products = await request(app).get('/api/products');
    const id = products.body[0].id;
    const res = await request(app).delete(`/api/products/${id}`);
    expect(res.status).toBe(204);
  });
});
