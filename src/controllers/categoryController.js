const { Category } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [['id', 'ASC']] });
    res.json(categories);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения категорий' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: 'Категория не найдена' });
    res.json(category);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения категории' });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Требуется поле name' });

    const category = await Category.create({ name, description: description ?? null });
    res.status(201).json(category);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания категории' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: 'Категория не найдена' });

    const { name, description } = req.body;
    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;

    await category.save();
    res.json(category);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления категории' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ error: 'Категория не найдена' });

    await category.destroy();
    res.json({ message: 'Категория удалена', category });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления категории' });
  }
};
