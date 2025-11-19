const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user");
const Store = require("./store");

const Rating = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

// Associations
User.hasMany(Rating, { foreignKey: "userId" });
Rating.belongsTo(User, { foreignKey: "userId" });

Store.hasMany(Rating, { as: "Ratings", foreignKey: "storeId" });
Rating.belongsTo(Store, { foreignKey: "storeId" });





module.exports = Rating;
