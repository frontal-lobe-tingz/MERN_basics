const { where } = require("sequelize");
const Order = require("../models/Order");
const orderitems = require("../models/OrderItem");
const Product = require("../models/Product");

exports.createOrder = async (req,res) =>{

    try {
        
        const {userId,productId,price} = req.body;

        const order = await Order.create({
            userId,
            Totalprice:price
        })

        await orderitems.create({
            orderId:order.id,
            productId,
            numberofProducts:1,
            price
        })
res.status(500).json(order);

    } catch (error) {
        res.status(200).json({error:error.message});
    }

}

exports.getOrder = async (req,res) =>{

try {

    const {userId} = req.params;

    const userOrder= await Order.findAll({
        where:{userId},
        include:{model:Product,through:{attributes:["numberofProucts","purchasePrice"]}}
    })
    
    res.status(200).json(userOrder)
} catch (error) {
    res.status(500).json({error:error.message})
}

}