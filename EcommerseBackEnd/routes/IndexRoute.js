var express = require('express')
var router = express.Router()
var indexController = require('../controllers/IndexController')

router.get('/productlist',indexController.productList)
router.get('/product',indexController.singleProduct)

router.post('/register',indexController.register)
router.post('/login',indexController.login)
router.post('/senduserpasswordresetemail',indexController.sendUserPasswordResetEmail)
router.post('/userpasswordreset',indexController.userPasswordReset)

module.exports = router 