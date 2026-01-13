const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const OrderItem = sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  orderId: { type: DataTypes.INTEGER, allowNull: false, field: 'order_id' },
  productId: { type: DataTypes.INTEGER, allowNull: false, field: 'product_id' },
  priceAtATime: { type: DataTypes.INTEGER, allowNull: false, field: 'price_at_a_time' },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, {
  tableName: 'order_items',
});

module.exports = OrderItem;
