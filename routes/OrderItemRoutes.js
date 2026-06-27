const express = require("express");
const router = express.Router();

const OrdetitemController =require("../controllers/OrderItemController");

router.post("/orderitem",OrderitemController.addorder);

module.exports =router;
