const { Category } = require('../models');

exports.getAll = async (req, res) => {
  const categories = await Category.findAll();
  res.json(categories);
};

exports.getById = async (req, res) => {
  const id = Number(req.params.id);
  const category = await Category.findByPk(id);

  if (!category) return res.status(404).json({ error: 'Категория не найдена' });
  res.json(category);
};

exports.create = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Требуется поле name' });

  const category = await Category.create({ name });
  res.status(201).json(category);
};

exports.updateById = async (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const category = await Category.findByPk(id);
  if (!category) return res.status(404).json({ error: 'Категория не найдена' });

  if (name !== undefined) category.name = name;
  await category.save();

  res.json(category);
};

exports.deleteById = async (req, res) => {
  const id = Number(req.params.id);

  const category = await Category.findByPk(id);
  if (!category) return res.status(404).json({ error: 'Категория не найдена' });

  try {
    await category.destroy();
    res.json({ message: 'Категория удалена', category });
  } catch (e) {
    res.status(400).json({ error: 'Нельзя удалить категорию: в ней есть товары' });
  }
};
