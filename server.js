const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'db', 'products.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readProducts() {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

function saveProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

app.get('/api/products', (req, res) => {
  const products = readProducts();
  const search = req.query.search?.toLowerCase();

  if (!search) {
    return res.json(products);
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  res.json(filteredProducts);
});

app.get('/api/products/low-stock', (req, res) => {
  const products = readProducts();
  const lowStockProducts = products.filter(
    (product) => product.stock <= product.reorderLevel
  );

  res.json(lowStockProducts);
});

app.get('/api/stats', (req, res) => {
  const products = readProducts();
  const totalProducts = products.length;
  const totalInventoryValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0
  );
  const lowStockCount = products.filter(
    (product) => product.stock <= product.reorderLevel
  ).length;

  res.json({
    totalProducts,
    totalInventoryValue: Number(totalInventoryValue.toFixed(2)),
    lowStockCount
  });
});

app.post('/api/products', (req, res) => {
  const { name, category, price, stock, reorderLevel } = req.body;

  if (!name || !category || price == null || stock == null || reorderLevel == null) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  if (price < 0 || stock < 0 || reorderLevel < 0) {
    return res.status(400).json({ message: 'Numbers cannot be negative.' });
  }

  const products = readProducts();
  const newProduct = {
    id: Date.now(),
    name,
    category,
    price: Number(price),
    stock: Number(stock),
    reorderLevel: Number(reorderLevel)
  };

  products.push(newProduct);
  saveProducts(products);

  res.status(201).json(newProduct);
});

app.delete('/api/products/:id', (req, res) => {
  const products = readProducts();
  const productId = Number(req.params.id);
  const updatedProducts = products.filter((product) => product.id !== productId);

  if (products.length === updatedProducts.length) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  saveProducts(updatedProducts);
  res.json({ message: 'Product deleted successfully.' });
});

app.listen(PORT, () => {
  console.log(`Inventory Insight Dashboard running at http://localhost:${PORT}`);
});
