const OrderController = require("../controllers/OrderController");

const express = require("express");

const router = express.Router();

router.post("/order/createorder",OrderController.createOrder);

router.post("/order/cartorder")

router.get("/:userId",OrderController.getOrder);


module.exports = router;