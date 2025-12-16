const express = require('express');
const app = express();
const PORT = 3000;

const { sequelize } = require('./src/models');

const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Сервер запущен. /api/products и /api/categories');
});

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Ошибка запуска:', err);
    process.exit(1);
  }
}

start();
