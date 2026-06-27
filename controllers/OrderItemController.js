const orderitem = require("../models/OrderItem");


exports.addorder = async (req,res) =>
    {

        try {

             const item = await orderitem.create({
            orderId,
            productId,
            numberofProducts,
            price
        });
            
        res.status(200).json(item);
        } catch (error) {
           
            res.status(500).json({error:error.message});

        }
        const {orderId,productId,numberofProducts,price}=req.body;

       



    }