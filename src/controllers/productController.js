const { Product, Category } = require('../models');

exports.getAll = async (req, res) => {
  const products = await Product.findAll({ include: Category });
  res.json(products);
};

exports.getById = async (req, res) => {
  const id = Number(req.params.id);
  const product = await Product.findByPk(id, { include: Category });

  if (!product) return res.status(404).json({ error: 'Товар не найден' });
  res.json(product);
};

exports.create = async (req, res) => {
  const { name, price, categoryId } = req.body;

  if (!name || typeof price !== 'number' || typeof categoryId !== 'number') {
    return res.status(400).json({
      error: 'Требуются поля: name (строка), price (число), categoryId (число)',
    });
  }

  const category = await Category.findByPk(categoryId);
  if (!category) return res.status(400).json({ error: 'Указанная категория не существует' });

  const product = await Product.create({ name, price, categoryId });
  res.status(201).json(product);
};

exports.updateById = async (req, res) => {
  const id = Number(req.params.id);
  const { name, price, categoryId } = req.body;

  const product = await Product.findByPk(id);
  if (!product) return res.status(404).json({ error: 'Товар не найден' });

  if (name !== undefined) product.name = name;

  if (price !== undefined) {
    if (typeof price !== 'number') return res.status(400).json({ error: 'Поле price должно быть числом' });
    product.price = price;
  }

  if (categoryId !== undefined) {
    if (typeof categoryId !== 'number') return res.status(400).json({ error: 'Поле categoryId должно быть числом' });

    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(400).json({ error: 'Указанная категория не существует' });

    product.categoryId = categoryId;
  }

  await product.save();
  res.json(product);
};

exports.deleteById = async (req, res) => {
  const id = Number(req.params.id);
  const product = await Product.findByPk(id);

  if (!product) return res.status(404).json({ error: 'Товар не найден' });

  await product.destroy();
  res.json({ message: 'Товар удалён', product });
};
