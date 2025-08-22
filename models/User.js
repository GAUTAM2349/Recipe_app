const { DataTypes } = require("sequelize");
const sequelize  = require("../config/database");

const User = sequelize.define("user", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  password: DataTypes.TEXT,
  bio: DataTypes.TEXT,
  profile_picture: DataTypes.TEXT,
  role: { type: DataTypes.STRING, defaultValue: "user" },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  isBanned: { type: DataTypes.BOOLEAN, defaultValue: false},
});

module.exports = User;



// async function createUserTable(){

//   try{

//     const createQuery = `
//     CREATE TABLE IF NOT EXISTS users(
//       name VARCHAR(255),
//       email VARCHAR(255) UNIQUE NOT NULL,
//       password TEXT,
//       bio TEXT,
//       profile_picture TEXT,
//       role VARCHAR(255) DEFAULT 'user',
//       "created_at" TIMESTAMP DEFAULT NOW(),
//       "isBanned" BOOLEAN DEFAULT FALSE
//     )
//     `;
    
//     await client.query(createQuery);
    
//   }catch(err){
//     console.log("error creating table..");
//   }
  
// }


