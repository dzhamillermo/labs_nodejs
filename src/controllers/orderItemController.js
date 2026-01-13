const { OrderItem, Product, Order } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const items = await OrderItem.findAll({ include: [Order, Product], order: [['id', 'ASC']] });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения позиций заказов' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const item = await OrderItem.findByPk(id, { include: [Order, Product] });
    if (!item) return res.status(404).json({ error: 'Позиция не найдена' });
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения позиции' });
  }
};

exports.create = async (req, res) => {
  try {
    const { orderId, productId, quantity, priceAtATime } = req.body;

    if (typeof orderId !== 'number' || typeof productId !== 'number') {
      return res.status(400).json({ error: 'Требуются orderId (число) и productId (число)' });
    }

    const q = typeof quantity === 'number' ? quantity : 1;

    let price = priceAtATime;
    if (typeof price !== 'number') {
      const product = await Product.findByPk(productId);
      if (!product) return res.status(400).json({ error: 'Товар не найден' });
      price = product.price;
    }

    const item = await OrderItem.create({
      orderId,
      productId,
      quantity: q,
      priceAtATime: price,
    });

    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания позиции заказа' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const item = await OrderItem.findByPk(id);
    if (!item) return res.status(404).json({ error: 'Позиция не найдена' });

    const { quantity, priceAtATime } = req.body;

    if (quantity !== undefined) {
      if (typeof quantity !== 'number') return res.status(400).json({ error: 'quantity должно быть числом' });
      item.quantity = quantity;
    }

    if (priceAtATime !== undefined) {
      if (typeof priceAtATime !== 'number') return res.status(400).json({ error: 'priceAtATime должно быть числом' });
      item.priceAtATime = priceAtATime;
    }

    await item.save();
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления позиции' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const item = await OrderItem.findByPk(id);
    if (!item) return res.status(404).json({ error: 'Позиция не найдена' });

    await item.destroy();
    res.json({ message: 'Позиция удалена', item });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления позиции' });
  }
};
