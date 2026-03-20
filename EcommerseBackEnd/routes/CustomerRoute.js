const express = require('express')
const authMiddleware = require('../middleware/auth-middleware')
var dotenv = require('dotenv')
dotenv.config({
    path:"./config/config.env"
})
const customerController = require('../controllers/CustomerController')
const imgUpload = require('../modals/singleupload')
var router = express.Router()

//middleware
router.use('/editprofile',authMiddleware)

//routing
router.put('/editprofile', customerController.editProfile)
router.post('/uploaddocument',imgUpload.single("upload_doc"),customerController.uploadDocument)
router.get('/profile', customerController.customerProfile)
router.get('/profilepic', customerController.customerProfilePic)
router.post('/cart',customerController.addToCart)
router.post('/changePassword',customerController.changePassword)
router.get('/cartdetails',customerController.cartDetails)
router.put('/deletecart',customerController.deleteCart)
router.post('/checkout',customerController.checkout)
router.post('/paymentverification',customerController.paymentVerification)
router.post('/orders',customerController.order)
router.get('/emptycart',customerController.emptyCart)
router.get('/orderlist',customerController.orderList)

router.get('/getkey', (req, res) =>
    res.status(200).json({ key: process.env.RAZORPAY_API_KEY })
);

module.exports = router