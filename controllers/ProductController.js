const Product = require("../models/Product");


exports.addProduct = async (req,res) => {
    try {

        const {pName,pPrice,pDescription,pStock,pImageUrl}= req.body;

        const product = await Product.create({
           pName,
           pPrice,
           pDescription,
           pStock,
           pImageUrl
        })
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.getProduct = async (req,res) => {
    try {
        const {id} = req.params;
        const product = Product.findOne({
            where:{id}
        })
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message:message.error});
    }
}

exports.getAllProducts = async (req,res) => {
    try {
        

        const products = await Product.findAll();

        res.status(200).json(products);

    } catch (error) {
        
        res.status(500).json({message:message.error});
    }
}

exports.updateProduct = async (req,res) =>
{

    try {

        const {id} = req.params;
         const {pName,pPrice,pDescription,pStock,pImageUrl}= req.body;

        await Product.update(
            {pName,
            pPrice,
            pDescription,
            pStock,
            pImageUrl},
            {where:{id}}

        )
        res.json({message:"product updated"})
        
    } catch (error) {
        res.status(500).json({message:"error updating"})
        
    }
}

exports.deleteProduct = async (req,res) =>{
    try {

        const {id} = req.params;

        await Product.destroy({
            where:{id}
        })
        
res.json({message:"product deleted"})

    } catch (error) {
        res.status(500).json({message:message.error})
    }

}