const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Store = require("./store");


const Product = sequelize.define("Product", {
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
}, {
  tableName: "Products"
});

Product.belongsTo(Store, { foreignKey: "storeId" });
Store.hasMany(Product, { as: "Products", foreignKey: "storeId" });

module.exports = Product;
