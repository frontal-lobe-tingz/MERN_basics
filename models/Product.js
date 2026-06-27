const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const product = sequelize.define("Product", {
  
    pName: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  pPrice: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  pDescription:{
    type:DataTypes.TEXT,

  },

  pStock:{
    type:DataTypes.INTEGER,
    defaultValue:0
  },

  pImageUrl:{
type:DataTypes.STRING
  }

});

module.exports=product;
