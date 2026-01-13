const { Review, Product, User } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      order: [['id', 'DESC']],
      include: [Product, User],
    });
    res.json(reviews);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения отзывов' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const review = await Review.findByPk(id, { include: [Product, User] });
    if (!review) return res.status(404).json({ error: 'Отзыв не найден' });
    res.json(review);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения отзыва' });
  }
};

exports.create = async (req, res) => {
  try {
    const { productId, text } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ error: 'Нужна авторизация' });
    if (typeof productId !== 'number' || !text) {
      return res.status(400).json({ error: 'Требуются поля productId (число) и text' });
    }

    const review = await Review.create({ productId, userId, text });
    res.status(201).json(review);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания отзыва' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const review = await Review.findByPk(id);
    if (!review) return res.status(404).json({ error: 'Отзыв не найден' });

    const { text } = req.body;
    if (text !== undefined) review.text = text;

    await review.save();
    res.json(review);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления отзыва' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const review = await Review.findByPk(id);
    if (!review) return res.status(404).json({ error: 'Отзыв не найден' });

    await review.destroy();
    res.json({ message: 'Отзыв удалён', review });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления отзыва' });
  }
};
