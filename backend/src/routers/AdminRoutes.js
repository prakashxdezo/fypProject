const express=require("express");
const sellerController = require("../controller/sellerController");
const router = express.Router();

router.patch("/seller/:id/status/:status", sellerController.updateSellerAccountStatus) //id is accessed through params id in sellercontroller account status method

module.exports=router;