const sequelize = require('./db');
const Category = require('./Category');
const Product = require('./Product');
const User = require('./User');

Category.hasMany(Product, { foreignKey: 'categoryId', onDelete: 'RESTRICT' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = { sequelize, Category, Product, User }