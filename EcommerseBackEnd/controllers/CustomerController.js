const customerModal = require('../modals/CustomerModal')
const documentModal = require('../modals/documentModal')
const cartModal = require('../modals/CartModal')
const bcrypt = require('bcrypt')
var fs = require('fs')
const Payment = require('../modals/paymentModel')
const crypto = require('crypto')
const instance = require('../server')
const orderModal = require('../modals/OrderModal')

var dotenv = require('dotenv')
dotenv.config({
    path: "./config/config.env"
})

const editProfile = async (req, res) => {
    const { id } = req.query
    const { name, mobile, gender, city, state, pincode } = req.body
    console.log(req.body)
    try {
        var updatedDetails = await customerModal.findByIdAndUpdate(
            { _id: id },
            {
                $set: {
                    name: name,
                    city: city,
                    state: state,
                    pincode: pincode,
                    mobile: mobile,
                    gender: gender,
                }
            },
            {
                new: true,
                newFindAndModify: false
            })

        return res.status(200).json({
            success: true,
            msg: "Customer Record Updated Successfully !",
            record: updatedDetails
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            msg: "Customer Record Not Updated!",
            Error: error
        })
    }

}

const uploadDocument = async (req, res) => {
    const { customer_id } = req.body
    const upload_doc = req.file.path
    console.log(upload_doc)
    console.log(customer_id)
    var doc = await documentModal.findOne({ customer_id: customer_id })
    try {
        if (doc) {
            var arr = doc.upload_doc.split('/')
            console.log(arr)
            var filename = arr[arr.length - 1]
            console.log(filename)
            //delete image from singleupload folder
            fs.unlink(`./singleupload/${filename}`, (err) => {
                if (err) {
                    console.log("File is not deleted:", err)
                } else {
                    console.log("File delete successfully")
                }
            });
            await documentModal.findByIdAndDelete({
                _id: doc._id
            }, {
                new: true,
                useFindAndModify: false
            })

            console.log("Previous Image Deleted Successfully")
        }
        const uploaddata = new documentModal({
            upload_doc: `http://localhost:${process.env.PORTNO}/` + upload_doc,
            customer_id: customer_id
        })
        const data = await uploaddata.save()
        return res.status(200).json({
            success: true,
            post: data
        })
    } catch (error) {
        return res.status(200).json({
            success: false,
            msg: "Image Not Uploaded!!"
        })
    }
}

const customerProfile = async (req, res) => {
    const { id } = req.query
    try {
        var customer = await customerModal.findOne({ _id: id })
        return res.status(200).json({
            record: customer,
            status: true
        })
    } catch (error) {
        var customer = await customerModal.findOne({ _id: id })
        return res.status(200).json({
            record: customer,
            status: true
        })
    }
}
const customerProfilePic = async (req, res) => {
    const { id } = req.query
    try {
        var customer = await documentModal.find({ customer_id: id })
        return res.status(200).json({
            record: customer,
            status: true
        })
    } catch (error) {
        return res.status(400).json({
            error: error,
            status: false
        })
    }
}

const addToCart = async (req, res) => {
    const { product_id, product_quantity, product_brand, product_variant_name, product_description, product_price, product_imageurl } = req.body;

    const { customer_id } = req.query
    console.log("Customer_Id:", customer_id)

    try {
        let cart = await cartModal.findOne({ customer_id });
        console.log("Cart:==>", cart)

        if (cart) {
            //cart exists for customer
            let itemIndex = cart.products.findIndex(p => p.product_id == product_id);
            console.log("Index:", itemIndex)
            if (itemIndex > -1) {
                //product exists in the cart, update the quantity
                let productItem = cart.products[itemIndex];
                productItem.product_quantity = product_quantity;
                cart.products[itemIndex] = productItem;
            } else {
                //product does not exists in cart, add new item
                cart.products.push({ product_id, product_quantity, product_brand, product_variant_name, product_description, product_price, product_imageurl });
            }
            cart = await cart.save();
            return res.status(201).send(cart);
        }
        else {

            //no cart for customer, create new cart
            const newCart = new cartModal({
                customer_id,
                products: [{ product_id, product_quantity, product_brand, product_variant_name, product_description, product_price, product_imageurl }]
            });
            const data = await newCart.save()
            return res.status(200).json({
                msg: "Product Added to Cart Successfully",
                carddetails: data
            });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({
            msg: "Product Not Added to Cart",
            error: err
        })
    }

}
const cartDetails = async (req, res) => {
    const { customer_id } = req.query
    try {
        let cart = await cartModal.findOne({ customer_id })
        console.log("Cart:==>", cart)
        return res.status(200).json({
            status: true,
            cartdetails: cart
        })
    } catch (error) {
        return res.status(500).json({
            status: false,
            error: error
        })
    }


}
const changePassword = async (req, res) => {
    const { id } = req.query
    const { oldPass, newPass, conPass } = req.body
    try {
        console.log(id)
        console.log(oldPass, newPass, conPass)
        const customer = await customerModal.findById(id)
        console.log(customer)
        const oldHashPass = customer.password
        if (oldPass && newPass && conPass) {
            const checkPass = await bcrypt.compare(oldPass, oldHashPass)
            console.log(checkPass)
            if (checkPass) {
                if (newPass && conPass) {
                    //newpassword and oldpassword can not be same
                    if (newPass != oldPass) {
                        if (newPass === conPass) {
                            const newHashPass = await bcrypt.hash(newPass, 10)
                            const updatedCustomer = await customerModal.findByIdAndUpdate(
                                {
                                    _id: customer._id
                                },
                                {
                                    $set: {
                                        password: newHashPass
                                    }
                                },
                                {
                                    new: true,
                                    useFindAndModify: false
                                }
                            )
                            console.log(updatedCustomer)
                            console.log("Password changed successfully")
                            return res.status(200).json({
                                status: true,
                                msg: "Password changed successfully",
                                record: customer
                            })
                        } else {
                            return res.status(400).json({
                                status: false,
                                msg: "New password or confirm password doesn't match",
                            })
                        }
                    } else {
                        return res.status(400).json({
                            status: false,
                            msg: "New password and old password can not be same",
                        })
                    }

                } else {
                    console.log("All fields are required")
                    return res.status(400).json({
                        status: false,
                        msg: "All fields are required",
                    })
                }
            } else {
                return res.status(400).json({
                    status: false,
                    msg: "Old password doesn't match",
                })
            }
        } else {
            return res.status(400).json({
                status: false,
                msg: "All fields are required",
            })
        }
    } catch (error) {
        return res.status(400).json({
            status: false,
            msg: "Something went wrong",
            error: error
        })
    }
}
const deleteCart = async (req, res) => {
    const { _id, product_id } = req.query
    console.log(_id, product_id)
    try {
        var cartdetail = await cartModal.findOne({ _id })
        console.log(cartdetail)
        if (cartdetail != null) {
            var newarr = cartdetail.products.filter((cart) => cart.product_id !== product_id)
            console.log(newarr)
            const updatedDetails = await cartModal.findByIdAndUpdate(
                { _id },
                {
                    $set: {
                        products: newarr
                    }
                },
                {
                    new: true,
                    newFindAndModify: false
                })
            return res.status(200).json({
                success: true,
                msg: "Product Deleted Successfully !",
                cart: updatedDetails
            })
        }
        return res.status(200).json({
            success: true,
            msg: "Product Not Available",
            cart: updatedDetails
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            msg: "Product Not Deleted",
            Error: error
        })
    }

}
const checkout = async (req, res) => {

    const options = {
        amount: Number(req.body.amount) * 100,
        currency: "INR",
    };
    console.log("Options:", options)

    try {
        const order = await instance.orders.create(options);
        console.log("Order:", order)
        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        console.log("CheckOut Error:", error)
        res.status(400).json({
            success: false,
            error,
        });
    }
};

const paymentVerification = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
        req.body;

    console.log("Request Body:", req.body)

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
        .update(body.toString())
        .digest("hex");

    console.log(expectedSignature)

    const isAuthentic = expectedSignature === razorpay_signature;

    console.log(isAuthentic)
    if (isAuthentic) {
        // Database comes here
        var result = await Payment.create({
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        });
        console.log(result)
        res.redirect(
            `http://localhost:3000/customer/paymentsuccess?reference=${razorpay_payment_id}`
        );
    } else {
        res.status(400).json({
            success: false,
        });
    }
};

// const order = async (req, res) => {
//     const { customer_id } = req.query
//     const {
//         product_id,
//         product_brand, product_variant_name,
//         product_price, product_description, product_quantity, product_imageurl
//     } = req.body
//     console.log(req.body)
//     try {
//         let getorder = await orderModal.findOne({ customer_id });
//         console.log("Get order:",getorder)
//         if (getorder) {
//             let itemIndex = getorder.orders.findIndex(p => p.customer_id === customer_id);
//             console.log("Index:", itemIndex)

//             if (itemIndex > -1) {
//                 getorder.orders.push({product_id,
//                     product_brand, product_variant_name,
//                     product_price, product_description, product_quantity, product_imageurl
//                 })
//                 var orders = await getorder.save();
//                 return res.status(200).json({
//                     success: true,
//                     msg: "Order Created Successfully",
//                     orderlist: orders
//                 })
//             }
//         } 
//         else {
//             const orders = new orderModal({
//                 customer_id,
//                 orders: getorder.orders.push({product_id,
//                     product_brand, product_variant_name,
//                     product_price, product_description, product_quantity, product_imageurl
//                 })
//             })
//             await orders.save()
//             return res.status(200).json({
//                 success: true,
//                 msg: "Order Created Successfully",
//                 orderlist: orders
//             })
//         }
//     } catch (error) {
//         return res.status(400).json({
//             success: false,
//             msg: "Order Not Created",
//             error
//         })
//     }
// }

const order = async (req, res) => {
    try {
        const { customer_id, orders } = req.body;

        // Check if the customer already has an order
        let existingOrder = await orderModal.findOne({ customer_id });

        if (existingOrder) {
            // Add new orders to the existing order
            existingOrder.orders.push(...orders);
            await existingOrder.save();
            return res.status(200).json({ message: "Order updated successfully" });
        }

        // Create a new order if none exists
        await orderModal.create({ customer_id, orders });
        res.status(201).json({ message: "Order created successfully" });

    } catch (error) {
        console.error("Error processing order:", error);
        res.status(500).json({ message: "Something went wrong" });
    }
};


const emptyCart = async (req, res) => {
    const { customer_id } = req.query
    try {
        await cartModal.deleteMany({ customer_id })
        return res.status(200).json({
            success: true,
            msg: "Cart is Empty Successfully",
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            error
        })
    }
}

const orderList = async (req, res) => {
    const { customer_id } = req.query
    try {
        var orders = await orderModal.find({ customer_id })
        return res.status(200).json({
            success: true,
            orderlist: orders,
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            error
        })
    }

}

module.exports = {
    editProfile,
    uploadDocument,
    customerProfile,
    addToCart,
    changePassword,
    cartDetails,
    deleteCart,
    customerProfilePic,
    checkout,
    paymentVerification,
    order,
    emptyCart,
    orderList
}