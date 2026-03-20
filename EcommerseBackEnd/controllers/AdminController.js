const productModal = require('../modals/ProductModal')
const customerModal = require('../modals/CustomerModal')
const fs = require('fs')
const orderModal = require('../modals/OrderModal')

var dotenv = require('dotenv')
dotenv.config({
    path: "./config/config.env"
})
const addproduct = async (req, res) => {
    console.log(req.body)
    const { product_brand, product_variant_name, product_category, product_max_retailprice, product_sellingprice, product_discount_percentage, product_size, product_description, product_quantity, product_availability } = req.body
    const productimage = req.files
    console.log(productimage)

    var newprod = productimage.map((data) => {
        return {
            type: data.mimetype,
            name: data.filename,
            path: `http://localhost:${process.env.PORTNO}/` + data.path,
            size: data.size
        }
    })
    try {
        console.log("New Product:", newprod)
        const uploadproduct = new productModal({
            product_brand,
            product_category,
            product_sellingprice,
            product_max_retailprice,
            product_discount_percentage,
            product_size,
            product_description,
            product_quantity,
            product_availability,
            product_variant_name,
            product_imageurl: newprod
        })
        console.log(uploadproduct)
        await uploadproduct.save()
        return res.status(200).json({
            success: true,
            products: uploadproduct
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            error: error
        })
    }

}
const deleteproduct = async (req, res) => {
    const { product_id } = req.query
    console.log(product_id)
    try {
        var data = await productModal.findByIdAndDelete({ _id: product_id })
        console.log(data.product_imageurl[0])
        var name = data.product_imageurl[0].name
        console.log(name)
        for (const obj of data.product_imageurl) {
            fs.unlink(`./multipleuploaddocuments/${obj.name}`, (err) => {
                if (err) {
                    console.log("File is not deleted:", err)
                } else {
                    console.log("File delete successfully")
                }
            });
        }
        return res.status(200).json({
            status: true,
            msg: "Product Deleted Successfully",
        })
    } catch (error) {
        return res.status(400).json({
            status: false,
            msg: "Product not Deleted",
            err: error
        })
    }
}
const customerlist = async (req, res) => {
    try {
        var customers = await customerModal.find()
        return res.status(200).json({
            "status": true,
            "list": customers
        })
    } catch (error) {
        return res.status(200).json({
            "status": false,
            "error": error
        })
    }

}

const manageCustomerStatus = async (req, res) => {
    const { id, s } = req.query
    console.log("get id:===>", id, s)
    if (s == "block") {
        const result = await customerModal.findByIdAndUpdate({
            _id: id
        }, {
            $set: {
                status: 0
            }
        }, {
            new: true,
            useFindAndModify: false
        })
        res.status(200).json({
            success: true,
            msg: result,
        })
    }
    else if (s == "verify") {
        const result = await customerModal.findByIdAndUpdate({
            _id: id
        }, {
            $set: {
                status: 1
            }
        }, {
            new: true,
            useFindAndModify: false
        })
        res.status(200).json({
            success: true,
            msg: result,
        })
    }
    else {
        await customerModal.findByIdAndDelete({
            _id: id
        }, {
            new: true,
            useFindAndModify: false
        })
        res.status(200).json({
            success: true,
            msg: "Record Delete Successfully!!",
        })
    }
}

const viewOrders = async (req, res) => {
    try {
        var orders = await orderModal.find()
        res.status(200).json({
            success: true,
            vieworders: orders,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error,
        })
    }


}
module.exports = {
    addproduct,
    deleteproduct,
    customerlist,
    manageCustomerStatus,
    viewOrders
}