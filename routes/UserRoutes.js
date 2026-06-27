const usercontrollers = require("../controllers/UserController");

const express = require("express");

const router = express.Router();

router.post("/register",usercontrollers.registerUser);
router.post("/login",usercontrollers.loginUser);
router.put("/updateUser/:id",usercontrollers.updateProfile);
router.delete("/deleteProfile/:id",usercontrollers.deleteProfile)
module.exports=router;
