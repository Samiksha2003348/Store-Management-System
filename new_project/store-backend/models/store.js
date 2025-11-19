const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user");

const Store = sequelize.define("Store", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
  },
  ownerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

// Associations
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });
User.hasMany(Store, { as: "stores", foreignKey: "ownerId" });

Store.hasMany(Product, { foreignKey: "storeId", as: "Products" });
Product.belongsTo(Store, { foreignKey: "storeId" });

Store.hasMany(Rating, { foreignKey: "storeId", as: "Ratings" });
Rating.belongsTo(Store, { foreignKey: "storeId" });

module.exports = Store;
