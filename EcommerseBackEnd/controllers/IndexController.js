var customerModal = require('../modals/CustomerModal')
var productModal = require('../modals/ProductModal')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');
const transporter = require('../modals/emailConfig')

const productList = async (req, res) => {
    try {
        var prodList = await productModal.find()
        console.log(prodList)
        return res.status(200).json({
            status: true,
            "products": prodList
        })
    } catch (error) {
        return res.status(400).json({
            status: false,
            "error": error
        })
    }

}

const singleProduct = async (req, res) => {
    const { id } = req.query
    try {
        const product = await productModal.findById(id)
        return res.status(200).json({
            status: true,
            "product": product,
        })
    } catch (error) {
        return res.status(400).json({
            status: false,
            "error": error
        })
    }

}
const register = async (req, res) => {
    //get all body parameters
    console.log(req.body)
    const { name, email, password, mobile, gender, state, city, pincode } = req.body
    //logic for email checking
    var isExist = await customerModal.findOne({ email })
    console.log(isExist)
    if (isExist) {
        return res.status(400).json({
            status: false,
            "msg": "Email Already Exists"
        })
    }
    //logic for creating hash password
    var hashpassword = await bcrypt.hash(password, 10)
    console.log(hashpassword)

    var customer = new customerModal({
        name,
        email,
        password: hashpassword,
        city,
        state,
        pincode,
        mobile,
        gender,
    })
    try {
        var customerrecord = await customer.save()
        return res.status(200).json({
            status: true,
            "record": customerrecord,
            "msg": "Customer Register Successfully"
        })
    } catch (error) {
        return res.status(400).json({
            status: false,
            "error": error,
            "msg": "Customer Not Register"
        })
    }

}

const login = async (req, res) => {
    const { email, password } = req.body
    console.log(email, password)
    var customer = await customerModal.findOne({ email })
    console.log(customer)
    if (customer != null) {
        var isMatch = await bcrypt.compare(password, customer.password)
        console.log(isMatch)
        if (customer.email === email && isMatch) {
            //token
            const token = jwt.sign({ customer_id: customer._id }, process.env.JWT_SECRET_KEY, { expiresIn: '5d' })

            return res.status(200).json({
                status: true,
                record: customer,
                token: token,
                msg: "Login Successfully"
            })
        } else {
            return res.status(400).json({
                status: false,
                "msg": "Email or Password is inValid",
            })
        }
    } else {
        return res.status(400).json({
            status: false,
            "msg": "Email Not Registered",
        })
    }
}

const sendUserPasswordResetEmail = async (req, res) => {
    const { email } = req.body
    if (email) {
        const customer = await customerModal.findOne({ email })
        if (customer) {
            const secret = customer._id + process.env.JWT_SECRET_KEY
            const token = jwt.sign({ customer_id: customer._id }, secret, { expiresIn: '30m' })

            const link = "http://localhost:3000/forgotpassword?id=" + customer._id + "&token=" + token

            var mailOptions = {
                from: process.env.EMAIL_USER, // sender address
                to: customer.email, // list of receivers
                subject: "Reset Password", // Subject line
                text: "Link for Password Reset", // plain text body
                html: "<h3>Hii " + customer.name + ",Please copy this link <a href=" + link + "> and reset your password</a></h3>"
            }
            let info = await transporter.sendMail(mailOptions)
            return res.status(200).json({
                success: true,
                msg: "Password Reset Email Send...Please Check Your Email",
                "Info": info,
                id: customer._id,
                token: token
            })
        } else {
            return res.status(400).json({
                success: false,
                msg: "Email does not exists.",
            })
        }
    } else {
        return res.status(400).json({
            success: false,
            msg: "Email Fields are required",
        })
    }
}

const userPasswordReset = async (req, res) => {
    const { password, confirm_password } = req.body
    const { id, token } = req.query
    console.log("get:===>", id, token)
    console.log(password, confirm_password)
    try {
        const customer = await customerModal.findById(id)
        const new_secret = customer._id + process.env.JWT_SECRET_KEY
        const { customer_id } = jwt.verify(token, new_secret)
        console.log(customer_id)
        if (password && confirm_password) {
            if (password !== confirm_password) {
                return res.status(400).json({
                    success: false,
                    msg: "New Password and Confirm Password doesn't match",
                })
            }
            else {
                const newHashPassword = await bcrypt.hash(password, 10)
                console.log(customer._id)
                const data = await customerModal.findByIdAndUpdate({ _id: customer._id }, { $set: { password: newHashPassword } }, {
                    new: true,
                    useFindAndModify: false
                })
                return res.status(200).json({
                    success: true,
                    msg: "Password reset successfully",
                    record: data
                })
            }
        }
        else {
            return res.status(400).json({
                success: false,
                msg: "All Fields required",
            })
        }
    } catch (error) {
        return res.status(400).json({
            success: false,
            msg: "Invalid Token.",
        })
    }

}


module.exports = {
    productList,
    register,
    login,
    sendUserPasswordResetEmail,
    userPasswordReset,
    singleProduct
}