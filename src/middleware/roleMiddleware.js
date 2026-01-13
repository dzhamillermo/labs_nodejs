exports.roleRequired = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Нет авторизации' });
    }

    if (!req.user.role) {
      return res.status(403).json({ error: 'Роль пользователя не определена' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Недостаточно прав' });
    }

    next();
  };
};
