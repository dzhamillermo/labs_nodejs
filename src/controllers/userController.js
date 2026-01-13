const bcrypt = require('bcryptjs');
const { User } = require('../models');

function toPublicUser(u) {
  return {
    id: u.id,
    email: u.email,
    firstName: u.firstName,
    lastName: u.lastName,
    avatar: u.avatar,
    activationLink: u.activationLink,
    activated: u.activated,
    resetToken: u.resetToken,
    role: u.role,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  };
}

exports.getAll = async (req, res) => {
  try {
    const users = await User.findAll({ order: [['id', 'ASC']] });
    res.json(users.map(toPublicUser));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения пользователей' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
    res.json(toPublicUser(user));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка получения пользователя' });
  }
};

exports.create = async (req, res) => {
  try {
    const { email, password, firstName, lastName, avatar } = req.body;

    if (!email || !password) return res.status(400).json({ error: 'Требуются email и password' });
    if (password.length < 6) return res.status(400).json({ error: 'Пароль минимум 6 символов' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Пользователь с таким email уже существует' });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      passwordHash,
      firstName: firstName ?? null,
      lastName: lastName ?? null,
      avatar: avatar ?? null,
    });

    res.status(201).json(toPublicUser(user));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка создания пользователя' });
  }
};

exports.updateById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });

    const { email, password, firstName, lastName, avatar, activated, resetToken, role } = req.body;

    if (email !== undefined) user.email = email;
    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (avatar !== undefined) user.avatar = avatar;
    if (activated !== undefined) user.activated = !!activated;
    if (resetToken !== undefined) user.resetToken = resetToken;
    if (role !== undefined) user.role = role;

    if (password !== undefined) {
      if (password.length < 6) return res.status(400).json({ error: 'Пароль минимум 6 символов' });
      user.passwordHash = await bcrypt.hash(password, 10);
    }

    await user.save();
    res.json(toPublicUser(user));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка обновления пользователя' });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });

    await user.destroy();
    res.json({ message: 'Пользователь удалён', user: toPublicUser(user) });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка удаления пользователя' });
  }
};
