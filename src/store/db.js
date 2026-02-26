const { v4: uuidv4 } = require('uuid');

const products = new Map();
const orders = new Map();

function seedProducts() {
  const defaults = [
    { name: 'Croissant', price: 3.50, category: 'pastry', stock: 50 },
    { name: 'Sourdough Loaf', price: 7.00, category: 'bread', stock: 20 },
    { name: 'Chocolate Cake', price: 25.00, category: 'cake', stock: 5 },
    { name: 'Baguette', price: 4.00, category: 'bread', stock: 30 },
    { name: 'Cinnamon Roll', price: 4.50, category: 'pastry', stock: 40 },
  ];
  for (const item of defaults) {
    const id = uuidv4();
    products.set(id, { id, ...item, createdAt: new Date().toISOString() });
  }
}

function getAllProducts() {
  return [...products.values()];
}

function getProductById(id) {
  return products.get(id) || null;
}

function createProduct({ name, price, category, stock }) {
  const id = uuidv4();
  const product = { id, name, price, category, stock: stock ?? 0, createdAt: new Date().toISOString() };
  products.set(id, product);
  return product;
}

function updateProduct(id, updates) {
  const product = products.get(id);
  if (!product) return null;
  const updated = { ...product, ...updates, id };
  products.set(id, updated);
  return updated;
}

function deleteProduct(id) {
  return products.delete(id);
}

function getAllOrders() {
  return [...orders.values()];
}

function getOrderById(id) {
  return orders.get(id) || null;
}

function createOrder({ customerName, items }) {
  const id = uuidv4();
  let total = 0;
  const resolvedItems = [];

  for (const item of items) {
    const product = products.get(item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }
    if (product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }
    product.stock -= item.quantity;
    const lineTotal = product.price * item.quantity;
    total += lineTotal;
    resolvedItems.push({
      productId: product.id,
      productName: product.name,
      quantity: item.quantity,
      unitPrice: product.price,
      lineTotal,
    });
  }

  const order = {
    id,
    customerName,
    items: resolvedItems,
    total: Math.round(total * 100) / 100,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  orders.set(id, order);
  return order;
}

function updateOrderStatus(id, status) {
  const order = orders.get(id);
  if (!order) return null;
  order.status = status;
  return order;
}

function resetStore() {
  products.clear();
  orders.clear();
}

module.exports = {
  seedProducts,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  resetStore,
};
