import React, { useState, useEffect } from 'react'
import Header1 from '../Components/Header1'
import Footer from '../Components/Footer'
import { CART_DETAILS, DELETE_CART, CUSTOMER_DETAILS } from '../Utility/Constant'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const navigate = useNavigate()

  let grandtotal = 0
  const [cartdata, setcartdata] = useState([])
  const [cart_id, setcart_id] = useState("")
  const [details, setdetails] = useState({})


  useEffect(() => {
    getCartDetail()
    getCustomerDetails()
  }, [])

  const getCartDetail = () => {
    var c_id = localStorage.getItem("_id")
    axios.get(CART_DETAILS + c_id)
      .then((response) => {
        console.log(response.data.cartdetails._id)
        let data = response.data.cartdetails.products
        setcartdata(data)
        setcart_id(response.data.cartdetails._id)
      })
      .catch((err) => {
        console.log(err)
      })
  }
  const getCustomerDetails = () => {
    var cid = localStorage.getItem("_id")
    axios.get(CUSTOMER_DETAILS + cid)
      .then((response) => {
        console.log(response.data.record)
        setdetails(response.data.record)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const handleDelete = (pId) => {
    var url = DELETE_CART + cart_id + "&product_id=" + pId
    console.log(url)
    axios.put(url)
      .then((response) => {
        alert(response.data.msg)
        getCartDetail()
      })
      .catch((err) => {
        alert(err)
      })
  }

  const handleCheckOut = () => {
    navigate('/customer/makepayment', { state: { price: grandtotal.toFixed(2).toString() } })
  }

  const handleShopNow = () => {
    navigate('/customer')
  }



  return (
    <div>
      <Header1 />
      <form className="bg0 p-t-90 p-b-85" >
        <h4 className="mtext-105 cl2 txt-center p-b-30">
          Cart Details
        </h4>
        <div className="container">
          <div className="row">
            <div className="col-lg-10 col-xl-7 m-lr-auto m-b-50">
              <div className="m-l-25 m-r--38 m-lr-0-xl">
                <div className="wrap-table-shopping-cart">
                  {cartdata.length > 0 ?
                    <table className="table-shopping-cart">
                      <tr className="table_head">
                        <th className="column-1"></th>
                        <th className="column-2">Product</th>
                        <th className="column-3">Price</th>
                        <th className="column-4">Quantity</th>
                        <th className="column-5">Total</th>
                        <th className="column-6">Action</th>
                      </tr>
                      {cartdata.map((cart, index) =>
                        <tr className="table_row" key={index}>
                          <td className="column-1">
                            <div className="how-itemcart1">
                              <img src={cart.product_imageurl} alt="IMG" />
                            </div>
                          </td>
                          <td className="column-2">{cart.product_brand}&nbsp;{cart.product_variant_name}</td>
                          <td className="column-3">&#8377; {cart.product_price}</td>
                          <td className="column-4" style={{ textAlign: 'center' }}>
                            {cart.product_quantity}
                          </td>
                          {/* <td className="column-4">
                          <div className="wrap-num-product flex-w m-l-auto m-r-0">
                            <div className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"

                            >
                              <i className="fs-16 zmdi zmdi-minus"
                                
                              ></i>
                            </div>

                            <input className="mtext-104 cl3 txt-center num-product" type="number" name="num-product1" value="" />

                            <div className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"

                            >
                              <i className="fs-16 zmdi zmdi-plus"
                                
                              ></i>
                            </div>
                          </div>
                        </td> */}
                          <td className="column-5">&#8377; {cart.product_price * cart.product_quantity}
                            <p style={{ display: 'none' }}>{grandtotal += cart.product_price * cart.product_quantity}</p>
                          </td>
                          <td className="column-4">
                            <button
                              className="flex-c-m stext-101 cl0 size-116 bg10 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                              type='button'
                              onClick={() => handleDelete(cart.product_id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      )}
                    </table> : <div>
                      <h3 style={{ textAlign: 'center' }}>Your Cart is Empty</h3><br></br>
                      <button className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                      type='button'
                        onClick={handleShopNow}
                      >
                        Shop Now
                      </button></div>}
                </div>
              </div>
            </div>

            <div className="col-sm-10 col-lg-7 col-xl-5 m-lr-auto m-b-50">
              <div className="bor10 p-lr-40 p-t-30 p-b-40 m-l-63 m-r-40 m-lr-0-xl p-lr-15-sm">
                <h4 className="mtext-109 cl2 p-b-30">
                  Cart Totals
                </h4>

                <div className="flex-w flex-t bor12 p-t-15 p-b-30">
                  <div className="size-208 w-full-ssm">
                    <span className="stext-110 cl2">
                      Shipping:
                    </span>
                  </div>
                  <div className="bor8 bg0 m-b-12">
                    <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text" name="state" placeholder="State"
                      value={"State:   " + details.state}
                    />
                  </div>
                  <div className="bor8 bg0 m-b-12">
                    <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text" name="state" placeholder="City"
                      value={"City:   " + details.city}
                    />
                  </div>
                  <div className="bor8 bg0 m-b-22">
                    <input className="stext-111 cl8 plh3 size-111 p-lr-15"
                      type="text"
                      name="postcode"
                      placeholder="Postcode / Zip"
                      value={"Pincode:   " + details.pincode}
                    />
                  </div>
                </div>

                <div className="flex-w flex-t p-t-20 p-b-33">
                  <div className="size-208">
                    <span className="mtext-101 cl2">
                      Total:
                    </span>
                  </div>

                  <div className="size-209 p-t-1">
                    <span className="mtext-110 cl2">
                      &#8377;{grandtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                  type='button'
                  onClick={handleCheckOut}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
      <Footer />
    </div>
  )
}

export default Cart
