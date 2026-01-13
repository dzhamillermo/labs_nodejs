const { Product, Category } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page || '1', 10), 1);
    const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
    const offset = (page - 1) * limit;

    const categoryId = req.query.category_id || req.query.categoryId;

    const where = {};
    if (categoryId) where.categoryId = Number(categoryId);

    const result = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order: [['id', 'ASC']],
      include: [{ model: Category }],
    });

    res.json({
      items: result.rows,
      pagination: {
        page,
        limit,
        total: result.count,
        totalPages: Math.ceil(result.count / limit),
      },
    });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения списка товаров' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id, { include: Category });
    if (!product) return res.status(404).json({ error: 'Товар не найден' });
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения товара' });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, price, categoryId, image, description, stockQuantity } = req.body;

    if (!name || typeof price !== 'number' || typeof categoryId !== 'number') {
      return res.status(400).json({
        error: 'Требуются поля: name (строка), price (число), categoryId (число)',
      });
    }

    const product = await Product.create({
      name,
      price,
      categoryId,
      image: image ?? null,
      description: description ?? null,
      stockQuantity: typeof stockQuantity === 'number' ? stockQuantity : 0,
    });

    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания товара' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: 'Товар не найден' });

    const { name, price, categoryId, image, description, stockQuantity } = req.body;

    if (name !== undefined) product.name = name;

    if (price !== undefined) {
      if (typeof price !== 'number') return res.status(400).json({ error: 'price должно быть числом' });
      product.price = price;
    }

    if (categoryId !== undefined) {
      if (typeof categoryId !== 'number') return res.status(400).json({ error: 'categoryId должно быть числом' });
      product.categoryId = categoryId;
    }

    if (image !== undefined) product.image = image;
    if (description !== undefined) product.description = description;

    if (stockQuantity !== undefined) {
      if (typeof stockQuantity !== 'number') return res.status(400).json({ error: 'stockQuantity должно быть числом' });
      product.stockQuantity = stockQuantity;
    }

    await product.save();
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления товара' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: 'Товар не найден' });

    await product.destroy();
    res.json({ message: 'Товар удалён', product });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления товара' });
  }
};
