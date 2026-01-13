const { Order, OrderItem, Product } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const orders = await Order.findAll({ order: [['id', 'DESC']] });
    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения заказов' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ error: 'Заказ не найден' });
    res.json(order);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения заказа' });
  }
};

exports.create = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Нужна авторизация' });

    const { status, items } = req.body;

    const order = await Order.create({
      userId,
      status: status ?? 'new',
      amount: 0,
    });

    let amount = 0;

    if (Array.isArray(items) && items.length > 0) {
      for (const it of items) {
        const productId = Number(it.productId);
        const quantity = Number(it.quantity || 1);

        const product = await Product.findByPk(productId);
        if (!product) return res.status(400).json({ error: `Товар ${productId} не найден` });

        const priceAtATime = product.price;

        await OrderItem.create({
          orderId: order.id,
          productId,
          priceAtATime,
          quantity,
        });

        amount += priceAtATime * quantity;
      }
    }

    order.amount = amount;
    await order.save();

    res.status(201).json(order);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания заказа' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ error: 'Заказ не найден' });

    const { status, amount } = req.body;

    if (status !== undefined) order.status = status;
    if (amount !== undefined) {
      if (typeof amount !== 'number') return res.status(400).json({ error: 'amount должно быть числом' });
      order.amount = amount;
    }

    await order.save();
    res.json(order);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления заказа' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ error: 'Заказ не найден' });

    await order.destroy();
    res.json({ message: 'Заказ удалён', order });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления заказа' });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Нужна авторизация' });

    const orders = await Order.findAll({
      where: { userId },
      order: [['id', 'DESC']],
    });

    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения заказов пользователя' });
  }
};

exports.getOrderItems = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Нужна авторизация' });

    const orderId = Number(req.params.id);

    const order = await Order.findByPk(orderId);
    if (!order) return res.status(404).json({ error: 'Заказ не найден' });
    if (order.userId !== userId) return res.status(403).json({ error: 'Нет доступа к этому заказу' });

    const items = await OrderItem.findAll({
      where: { orderId },
      include: [Product],
      order: [['id', 'ASC']],
    });

    res.json(items);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения позиций заказа' });
  }
};
