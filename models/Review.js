const { DataTypes } = require("sequelize");
const  sequelize  = require("../config/database");


const Review = sequelize.define('review', {
  user_id: DataTypes.INTEGER,
  recipe_id: DataTypes.INTEGER,
  rating: { type: DataTypes.INTEGER, validate: { min: 1, max: 5 } },
  comment: DataTypes.TEXT,
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

module.exports = Review;


// const createQuery = `
//   CREATE TABLE IF NOT EXIST reviews(
//     "user_id" INTEGER NOT NULL,
//     "recipe_id" INTEGER NOT NULL,
//     rating INTEGER CHECK (rating >= 1 AND rating <= 5),
//     comment TEXT,
//     "created_at" TIMESTAMP DEFAULT NOW(),
//     CONSTRAINT "user_id" FOREIGN KEY 
//   )
// `;