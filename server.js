const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Ноутбук', price: 80000 },
  { id: 2, name: 'Смартфон', price: 40000 },
  { id: 3, name: 'Наушники', price: 5000 },
];

let nextId = 4;

app.get('/', (req, res) => {
  res.send('Сервер успешно запущен. Для просмотра списка товаров --> /api/products');
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Товар не найден!' });
  }

  res.json(product);
});

app.post('/api/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || typeof price !== 'number') {
    return res.status(400).json({ error: 'Требуются поля name и price, где price должно быть числом' });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, price } = req.body;

  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Товар не найден!' });
  }

  const product = products[productIndex];

  if (name !== undefined) product.name = name;
  if (price !== undefined) {
    if (typeof price !== 'number') {
      return res.status(400).json({ error: 'price должно быть числом' });
    }
    product.price = price;
  }

  products[productIndex] = product;
  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Товар не найден!' });
  }

  const deleted = products[productIndex];
  products.splice(productIndex, 1);

  res.json({ message: 'Товар удален', product: deleted });
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3000');
});
