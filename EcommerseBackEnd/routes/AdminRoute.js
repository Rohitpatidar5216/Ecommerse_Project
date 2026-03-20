var express = require('express')
var router = express.Router()
var adminController = require('../controllers/AdminController')
var multipleimgupload = require('../modals/multipleimgupload')

router.post("/addproduct",multipleimgupload.array("product_imageurl",12),adminController.addproduct)
router.delete("/deleteproduct",adminController.deleteproduct)
router.get("/customerlist",adminController.customerlist)
router.put("/managecustomer",adminController.manageCustomerStatus)
router.get("/vieworders",adminController.viewOrders)
module.exports = router 