import React, { useEffect, useState, useRef } from 'react'
import Footer from '../Components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import Header1 from '../Components/Header1';
import { CUSTOMER_DETAILS, CUSTOMER_PIC, C_URL, PRODUCT_LIST } from '../Utility/Constant'
import axios from 'axios';
import Header2 from '../Components/Header2';

const Customer = () => {
  const searchdata = useRef();
  const [products, setproducts] = useState([])
  const [categorylist, setcategorylist] = useState([])

  useEffect(() => {
    productList()
  }, [])

  const productList = () => {
    axios.get(PRODUCT_LIST)
      .then((response) => {
        console.log(response.data.products)
        setproducts(response.data.products)
        setcategorylist(response.data.products)
      })
      .catch((err) => {
        alert(err)
      })
  }

  const handleSearch = () => {
    var value = searchdata.current.value
    console.log("Search data:",value.toLowerCase())
    if (value != "") {
      var newData = products.filter((prod) => {
        var arr = Object.values(prod)
        var str = arr[1] + " " + arr[4]
        console.log(str)
        return str.toLowerCase().includes(value.toLowerCase())
      })
      console.log("NewData:", newData)
      setproducts(newData)
    } else {
      setproducts(categorylist)
    }
  }

  return (
    <div>
      <Header1 />
      {/* <Header2 /> */}
      <div className="bor17 of-hidden pos-relative" style={{ marginTop: 100, marginLeft: 10, marginRight: 10 }}>
        <input className="stext-103 cl2 plh4 size-116 p-l-28 p-r-55" type="text" name="search" placeholder="Search By Product Brand"
        ref={searchdata}
        onChange={handleSearch}
        />
        <button className="flex-c-m size-122 ab-t-r fs-18 cl4 hov-cl1 trans-04">
          <i className="zmdi zmdi-search"></i>
        </button>
      </div>


      <section style={{ marginTop: 10 }}>
        <div className="container">
            <div className="row isotope-grid">
              {products.length > 0 ?
                products.map((product, index) =>
                  <div className="col-sm-6 col-md-4 col-lg-3  col-xl-3 col-xxl-3 p-b-35 isotope-item women " key={index}>

                    <div className="block2">
                      <div className="block2-pic hov-img0">
                        <img src={product.product_imageurl[0].path} alt="IMG-PRODUCT" />

                        <Link to={`${C_URL}productdetails/${product._id}`}

                          className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1"
                        >
                          Quick View
                        </Link>
                      </div>

                      <div className="block2-txt flex-w flex-t p-t-14">
                        <div className="block2-txt-child1 flex-col-l ">
                          <a href="product-detail.html" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                            {product.product_description}
                          </a>

                          <span className="stext-105 cl3">
                            &#8377;{product.product_sellingprice}
                          </span>
                        </div>

                        <div className="block2-txt-child2 flex-r p-t-3">
                          <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                            <img className="icon-heart1 dis-block trans-04" src="images/icons/icon-heart-01.png" alt="ICON" />
                            <img className="icon-heart2 dis-block trans-04 ab-t-l" src="images/icons/icon-heart-02.png" alt="ICON" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : <h1>Products Not Found</h1>}
            </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}

export default Customer
