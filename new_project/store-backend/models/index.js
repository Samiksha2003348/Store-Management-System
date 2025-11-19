const sequelize = require("../config/db");

const User = require("./user");
const Store = require("./store");
const Product = require("./product");
const Rating = require("./rating");

// Owner ↔ Store
User.hasMany(Store, { foreignKey: "ownerId", as: "stores" });
Store.belongsTo(User, { foreignKey: "ownerId", as: "owner" });

// Store ↔ Product
Store.hasMany(Product, { foreignKey: "storeId", as: "Products" });
Product.belongsTo(Store, { foreignKey: "storeId", as: "Store" });

// Store ↔ Rating
Store.hasMany(Rating, { foreignKey: "storeId", as: "Ratings" });
Rating.belongsTo(Store, { foreignKey: "storeId", as: "Store" });

// User ↔ Rating
User.hasMany(Rating, { foreignKey: "userId", as: "UserRatings" });
Rating.belongsTo(User, { foreignKey: "userId", as: "User" });


module.exports = { sequelize, User, Store, Product, Rating };
