const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Review = sequelize.define('Review', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  productId: { type: DataTypes.INTEGER, allowNull: false, field: 'product_id' },
  userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
  text: { type: DataTypes.TEXT, allowNull: false },
}, {
  tableName: 'reviews',
});

module.exports = Review;
