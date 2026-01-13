const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },

  passwordHash: { type: DataTypes.STRING, allowNull: false },

  role: { type: DataTypes.STRING, allowNull: false, defaultValue: 'user' },

  isEmailVerified: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  emailVerifyToken: { type: DataTypes.STRING, allowNull: true },

  resetToken: { type: DataTypes.STRING, allowNull: true },
  resetTokenExpiresAt: { type: DataTypes.DATE, allowNull: true },
});

module.exports = User;
