const request = require('supertest');
const app = require('../src/app');
const db = require('../src/store/db');

beforeEach(() => {
  db.resetStore();
  db.seedProducts();
});

describe('POST /api/orders', () => {
  it('creates an order and decrements stock', async () => {
    const products = (await request(app).get('/api/products')).body;
    const product = products[0];
    const originalStock = product.stock;

    const res = await request(app)
      .post('/api/orders')
      .send({ customerName: 'Alice', items: [{ productId: product.id, quantity: 2 }] });

    expect(res.status).toBe(201);
    expect(res.body.customerName).toBe('Alice');
    expect(res.body.total).toBe(product.price * 2);
    expect(res.body.status).toBe('pending');

    const updated = (await request(app).get(`/api/products/${product.id}`)).body;
    expect(updated.stock).toBe(originalStock - 2);
  });

  it('rejects order with insufficient stock', async () => {
    const products = (await request(app).get('/api/products')).body;
    const product = products[0];

    const res = await request(app)
      .post('/api/orders')
      .send({ customerName: 'Bob', items: [{ productId: product.id, quantity: 9999 }] });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain('Insufficient stock');
  });

  it('rejects order without customerName', async () => {
    const res = await request(app)
      .post('/api/orders')
      .send({ items: [{ productId: 'x', quantity: 1 }] });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/orders', () => {
  it('returns placed orders', async () => {
    const products = (await request(app).get('/api/products')).body;

    await request(app)
      .post('/api/orders')
      .send({ customerName: 'Carol', items: [{ productId: products[0].id, quantity: 1 }] });

    const res = await request(app).get('/api/orders');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].customerName).toBe('Carol');
  });
});

describe('PATCH /api/orders/:id/status', () => {
  it('updates order status', async () => {
    const products = (await request(app).get('/api/products')).body;
    const order = (await request(app)
      .post('/api/orders')
      .send({ customerName: 'Dave', items: [{ productId: products[0].id, quantity: 1 }] })).body;

    const res = await request(app)
      .patch(`/api/orders/${order.id}/status`)
      .send({ status: 'ready' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ready');
  });

  it('rejects invalid status', async () => {
    const products = (await request(app).get('/api/products')).body;
    const order = (await request(app)
      .post('/api/orders')
      .send({ customerName: 'Eve', items: [{ productId: products[0].id, quantity: 1 }] })).body;

    const res = await request(app)
      .patch(`/api/orders/${order.id}/status`)
      .send({ status: 'invalid' });

    expect(res.status).toBe(400);
  });
});
