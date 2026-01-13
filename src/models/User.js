const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  email: { type: DataTypes.STRING, allowNull: false, unique: true },

  passwordHash: { type: DataTypes.STRING, allowNull: false, field: 'password' },

  firstName: { type: DataTypes.STRING, allowNull: true, field: 'first_name' },
  lastName: { type: DataTypes.STRING, allowNull: true, field: 'last_name' },

  avatar: { type: DataTypes.STRING, allowNull: true },

  activationLink: { type: DataTypes.STRING, allowNull: true },
  activated: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },

  resetToken: { type: DataTypes.STRING, allowNull: true },

  role: { type: DataTypes.STRING, allowNull: false, defaultValue: 'user' },
}, {
  tableName: 'users',
});

module.exports = User;
