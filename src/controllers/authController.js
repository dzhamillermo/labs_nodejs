const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { Op } = require('sequelize');
const { User } = require('../models');
const { sendMail } = require('../services/mailer');

function signToken(user) {
  const secret = process.env.JWT_SECRET || 'dev_secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1h';

  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn }
  );
}

exports.register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ error: 'Требуются поля email и password' });
  if (password.length < 6) return res.status(400).json({ error: 'Пароль должен быть не короче 6 символов' });

  const existing = await User.findOne({ where: { email } });
  if (existing) return res.status(400).json({ error: 'Пользователь с таким email уже существует' });

  const passwordHash = await bcrypt.hash(password, 10);
  const emailVerifyToken = crypto.randomBytes(24).toString('hex');

  const user = await User.create({
    email,
    passwordHash,
    role: 'user',
    isEmailVerified: false,
    emailVerifyToken,
  });

  const verifyLink = `${process.env.BASE_URL || 'http://localhost:3000'}/api/auth/verify?token=${emailVerifyToken}`;

  await sendMail({
    to: user.email,
    subject: 'Подтверждение почты (Lab6)',
    text: `Подтвердите почту по ссылке: ${verifyLink}`,
  });

  res.status(201).json({
    message: 'Регистрация успешна. Проверьте почту для подтверждения.',
    user: { id: user.id, email: user.email },
  });
};

exports.verifyEmail = async (req, res) => {
  const token = req.query.token;
  if (!token) return res.status(400).json({ error: 'Нет token' });

  const user = await User.findOne({ where: { emailVerifyToken: token } });
  if (!user) return res.status(400).json({ error: 'Неверный токен подтверждения' });

  user.isEmailVerified = true;
  user.emailVerifyToken = null;
  await user.save();

  res.json({ message: 'Почта подтверждена. Теперь можно войти.' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Требуются поля email и password' });

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Неверный email или пароль' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Неверный email или пароль' });

  if (!user.isEmailVerified) {
    return res.status(403).json({ error: 'Подтвердите email (проверьте почту)' });
  }

  const token = signToken(user);

  res.json({
    message: 'Вход выполнен',
    user: { id: user.id, email: user.email, role: user.role },
    token,
  });
};

exports.requestReset = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Требуется поле email' });

  const user = await User.findOne({ where: { email } });
  if (!user) return res.json({ message: 'Если email существует — письмо отправлено' });

  const resetToken = crypto.randomBytes(24).toString('hex');
  user.resetToken = resetToken;
  user.resetTokenExpiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 минут
  await user.save();

  const link = `${process.env.BASE_URL || 'http://localhost:3000'}/api/auth/reset-password?token=${resetToken}`;

  await sendMail({
    to: user.email,
    subject: 'Сброс пароля (Lab6)',
    text: `Ссылка для сброса пароля: ${link}`,
  });

  res.json({ message: 'Если email существует — письмо отправлено' });
};

exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) return res.status(400).json({ error: 'Требуются token и newPassword' });
  if (newPassword.length < 6) return res.status(400).json({ error: 'Пароль должен быть не короче 6 символов' });

  const user = await User.findOne({
    where: {
      resetToken: token,
      resetTokenExpiresAt: { [Op.gt]: new Date() },
    },
  });

  if (!user) return res.status(400).json({ error: 'Токен неверный или истёк' });

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetToken = null;
  user.resetTokenExpiresAt = null;
  await user.save();

  res.json({ message: 'Пароль обновлён' });
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};

