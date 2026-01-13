const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  name: { type: DataTypes.STRING, allowNull: false },

  image: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },

  price: { type: DataTypes.INTEGER, allowNull: false },

  categoryId: { type: DataTypes.INTEGER, allowNull: false, field: 'category_id' },

  stockQuantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'stock_quantity' },
}, {
  tableName: 'products',
});

module.exports = Product;
