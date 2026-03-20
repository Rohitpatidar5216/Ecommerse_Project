import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer'
import axios from 'axios'
import { ORDER_LIST } from '../Utility/Constant'
import { useNavigate, Link } from 'react-router-dom'
import Header1 from '../Components/Header1'

const MyOrders = () => {
    const navigate = useNavigate()

    const [orderList, setorderList] = useState([])

    useEffect(() => {
        var c_id = localStorage.getItem('_id')
        axios.get(ORDER_LIST + c_id)
            .then((response) => {
                console.log(response)
                setorderList(response.data.orderlist[0].orders)
            })
            .catch((err) => {
                console.log(err)
                // alert(err)
            })
    }, [])

    const handleShopNow = () => {
        navigate('/customer/')
    }

    return (
        <div>
            <Header1 />
            <div className="bg0 p-t-90 p-b-85" >
                <h4 className="mtext-105 cl2 txt-center p-b-30">
                    My Orders
                </h4>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 col-xl-7 m-lr-auto m-b-50">
                            <div className="m-r--38 m-lr-0-xl">
                    <div className="wrap-table-shopping-cart">
                        {orderList.length > 0 ?
                        <table className="table-shopping-cart">
                            <tr className="table_head">
                            <th className="column-1">S.No</th>
                            <th className="column-1"></th>
                            <th className="column-1">Product</th>
                            <th className="column-1">Price</th>
                             <th className="column-1">Quantity</th>
                        </tr>
                        {orderList.map((order, index) =>
                        <tr className="table_row" key={index}>
                            <td className="column-1">
                                    {index + 1}
                            </td>
                            <td className="column-1">
                            <div className="how-itemcart1">
                                <img src={order.product_imageurl} alt="IMG" />
                            </div>
                                </td>
                            <td className="column-1">{order.product_brand}&nbsp;{order.product_variant_name}</td>
                            <td className="column-1">&#8377; {order.product_price}</td>
                            <td className="column-1" style={{ textAlign: 'center' }}>
                            {order.product_quantity}
                                                    </td>

                                                </tr>
                                            )}
                                        </table> : <div>
                                            <h3 style={{ textAlign: 'center' }}>No Order Found</h3><br></br>
                                            <button className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                                                type='button'
                                                onClick={handleShopNow}
                                            >
                                                Shop Now
                                            </button></div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default MyOrders
