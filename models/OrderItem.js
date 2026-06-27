const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const orderitems = sequelize.define("OrderItems",{

    numberofProducts:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    
    PurchasePrice:{
        type:DataTypes.FLOAT,
        allowNull:false
    }
})

module.exports=orderitems;
