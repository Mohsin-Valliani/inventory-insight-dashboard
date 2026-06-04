const productTable = document.getElementById('productTable');
const productForm = document.getElementById('productForm');
const searchInput = document.getElementById('searchInput');

async function loadStats() {
  const response = await fetch('/api/stats');
  const stats = await response.json();

  document.getElementById('totalProducts').textContent = stats.totalProducts;
  document.getElementById('inventoryValue').textContent = `$${stats.totalInventoryValue}`;
  document.getElementById('lowStockCount').textContent = stats.lowStockCount;
}

async function loadProducts() {
  const search = searchInput.value.trim();
  const url = search ? `/api/products?search=${encodeURIComponent(search)}` : '/api/products';
  const response = await fetch(url);
  const products = await response.json();

  productTable.innerHTML = '';

  products.forEach((product) => {
    const isLowStock = product.stock <= product.reorderLevel;
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock}</td>
      <td class="${isLowStock ? 'status-low' : 'status-ok'}">
        ${isLowStock ? 'Low Stock' : 'In Stock'}
      </td>
      <td><button onclick="deleteProduct(${product.id})">Delete</button></td>
    `;

    productTable.appendChild(row);
  });
}

async function deleteProduct(id) {
  await fetch(`/api/products/${id}`, { method: 'DELETE' });
  await refreshDashboard();
}

function clearSearch() {
  searchInput.value = '';
  loadProducts();
}

productForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const newProduct = {
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    price: Number(document.getElementById('price').value),
    stock: Number(document.getElementById('stock').value),
    reorderLevel: Number(document.getElementById('reorderLevel').value)
  };

  const response = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct)
  });

  if (!response.ok) {
    alert('Please check the product details and try again.');
    return;
  }

  productForm.reset();
  await refreshDashboard();
});

async function refreshDashboard() {
  await loadStats();
  await loadProducts();
}

refreshDashboard();
