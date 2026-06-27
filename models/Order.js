const sequelize = require("../config/database");
const {DataTypes} = require("sequelize");

const order = sequelize.define("Order",{
    totalPrice:{
        type:DataTypes.FLOAT
        ,allowNull:false
    }
})

module.exports = order;