const ProductController = require("../controllers/ProductController");

const express = require("express");

const router = express.Router();

router.post("/addProduct", ProductController.addProduct);
router.get("/getProduct/:id",ProductController.getProduct);
router.get("/getAllproducts",ProductController.getAllProducts);
router.put("/updateProduct/:id",ProductController.updateProduct);
router.delete("/deleteProducts/:id",ProductController.deleteProduct);


module.exports = router;