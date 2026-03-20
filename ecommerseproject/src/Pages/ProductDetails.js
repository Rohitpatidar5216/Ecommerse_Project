import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { SINGLE_PRODUCT, CART } from '../Utility/Constant'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import Header1 from '../Components/Header1'
import swal from 'sweetalert';


const ProductDetails = () => {
    const navigate = useNavigate()

    const { id } = useParams("");
    const [products, setproducts] = useState({});
    const [pimg, setpimg] = useState([])
    const [p_size, setp_size] = useState([])
    const [product_size, setproduct_size] = useState("")
    const [p_quantity, setp_quantity] = useState(1)

    useEffect(() => {
        productList()

    }, []);

    const productList = () => {
        var url = SINGLE_PRODUCT + id
        console.log(url)
        axios.get(url)
            .then((response) => {
                console.log(response.data)
                setproducts(response.data.product)
                setpimg(response.data.product.product_imageurl)
                let size = response.data.product.product_size
                let arrsize = size.split(",")
                console.log(arrsize)
                setp_size(arrsize)
            })
            .catch((err) => {
                alert(err)
            })
    }

    const handleIncre = () => {
        setp_quantity(p_quantity + 1)
    }
    const handleDecre = () => {
        if (p_quantity > 1) {
            setp_quantity(p_quantity - 1)
        }
    }

    

    const handleAddToCart = () => {

        var token = localStorage.getItem('token')
        var role = localStorage.getItem('role')
        var c_id = localStorage.getItem('_id');

        if (token != null && role === "customer") {
            let params = {
                "product_id": id,
                "product_quantity": p_quantity,
                "product_brand": products.product_brand,
                "product_variant_name": products.product_variant_name,
                "product_description": products.product_description,
                "product_price": products.product_sellingprice,
                "product_imageurl": products.product_imageurl[0].path
            }
            console.log(params)
            axios.post(CART + c_id, params)
                .then((response) => {
                    console.log(response);
                    swal(products.product_description, "is added to cart !", "success");
                    navigate("/customer/cart")
                })
                .catch((err) => {
                    alert(err.response.msg)
                })
        }
        else {
            //redirect login
            navigate("/login")
        }
        

    }

    return (
        <div>
            <Header1 />
            <section className="sec-product-detail bg0 p-t-65 p-b-60" style={{ marginTop: 40 }}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 col-lg-7 p-b-30">
                            <div className="p-l-25 p-r-30 p-lr-0-lg">
                                <div className="wrap-slick3 flex-sb flex-w">
                                    <div className="wrap-slick3-dots"></div>
                                    <div className="wrap-slick3-arrows flex-sb-m flex-w"></div>
                                    <div className="slick3 gallery-lb">
                                        {pimg.length > 0 ?
                                            pimg.map((product, index) =>
                                                <div className="item-slick3" >
                                                    <div className="wrap-pic-w pos-relative">
                                                        <img src={product.path} alt="IMG-PRODUCT" />
                                                        <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href="images/product-detail-01.jpg">
                                                            <i className="fa fa-expand"></i>
                                                        </a></div></div>) : <h1>No Image Found</h1>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-5 p-b-30">
                            <div className="p-r-50 p-t-5 p-lr-0-lg">
                                <h4 className="mtext-105 cl2 js-name-detail p-b-14">
                                    {products.product_description}
                                </h4>

                                <span className="mtext-106 cl2">
                                    &#8377;{products.product_sellingprice}&nbsp;&nbsp;
                                    <del style={{ color: 'lightgray' }}>&#8377;{products.product_max_retailprice}</del>&nbsp;&nbsp;
                                    <span style={{ color: 'green' }}>{products.product_discount_percentage}% Off</span>
                                </span>

                                <p className="stext-102 cl3 p-t-23">
                                    {products.product_brand}&nbsp;{products.product_variant}&nbsp;
                                    {products.product_description}
                                </p>
                                <p className="stext-102 cl3 p-t-23">
                                    <select class="form-select" aria-label="Default select example"
                                        name="product_size"
                                        required
                                        value={product_size}
                                        onChange={(e) => setproduct_size(e.target.value)}
                                    >
                                        <option>Select a Size</option>
                                        {p_size.map((size, index) =>
                                            <option>{size}</option>
                                        )}
                                    </select>
                                </p>
                                <p className="stext-102 cl3 p-t-23">
                                    Selected Size:{product_size}</p>


                                <div className="p-t-33">

                                    <div className="flex-w flex-r-m p-b-10">

                                        <div className="size-204 flex-w flex-m respon6-next">

                                            <div className="wrap-num-product flex-w m-r-20 m-tb-10">

                                                <div className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"
                                                    onClick={handleDecre}
                                                >
                                                    <i className="fs-16 zmdi zmdi-minus"></i>
                                                </div>

                                                <input className="mtext-104 cl3 txt-center num-product" type="number" name="num-product" value={p_quantity} />

                                                <div className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"
                                                    onClick={handleIncre}
                                                >
                                                    <i className="fs-16 zmdi zmdi-plus"></i>
                                                </div>
                                            </div>

                                            <button className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04 
                                            "
                                                onClick={handleAddToCart}
                                            >
                                                Add to cart
                                            </button>
                                        </div>
                                    </div>
                                </div>


                                {/* <div className="flex-w flex-m p-l-100 p-t-40 respon7">
                                    <div className="flex-m bor9 p-r-10 m-r-11">
                                        <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100" data-tooltip="Add to Wishlist">
                                            <i className="zmdi zmdi-favorite"></i>
                                        </a>
                                    </div>

                                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Facebook">
                                        <i className="fa fa-facebook"></i>
                                    </a>

                                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Twitter">
                                        <i className="fa fa-twitter"></i>
                                    </a>

                                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Google Plus">
                                        <i className="fa fa-google-plus"></i>
                                    </a>
                                </div> */}
                            </div>
                        </div>
                    </div>
                    {/* <div className="bor10 m-t-50 p-t-43 p-b-40">
                        <div className="tab01">
                            <ul className="nav nav-tabs" role="tablist">
                                <li className="nav-item p-b-10">
                                    <a className="nav-link active" data-toggle="tab" href="#description" role="tab">Description</a>
                                </li>

                                <li className="nav-item p-b-10">
                                    <a className="nav-link" data-toggle="tab" href="#information" role="tab">Additional information</a>
                                </li>

                                <li className="nav-item p-b-10">
                                    <a className="nav-link" data-toggle="tab" href="#reviews" role="tab">Reviews (1)</a>
                                </li>
                            </ul>
                            <div className="tab-content p-t-43">
						
						<div className="tab-pane fade show active" id="description" role="tabpanel">
							<div className="how-pos2 p-lr-15-md">
								<p className="stext-102 cl6">
									Aenean sit amet gravida nisi. Nam fermentum est felis, quis feugiat nunc fringilla sit amet. Ut in blandit ipsum. Quisque luctus dui at ante aliquet, in hendrerit lectus interdum. Morbi elementum sapien rhoncus pretium maximus. Nulla lectus enim, cursus et elementum sed, sodales vitae eros. Ut ex quam, porta consequat interdum in, faucibus eu velit. Quisque rhoncus ex ac libero varius molestie. Aenean tempor sit amet orci nec iaculis. Cras sit amet nulla libero. Curabitur dignissim, nunc nec laoreet consequat, purus nunc porta lacus, vel efficitur tellus augue in ipsum. Cras in arcu sed metus rutrum iaculis. Nulla non tempor erat. Duis in egestas nunc.
								</p>
							</div>
						</div>

						
						<div className="tab-pane fade" id="information" role="tabpanel">
							<div className="row">
								<div className="col-sm-10 col-md-8 col-lg-6 m-lr-auto">
									<ul className="p-lr-28 p-lr-15-sm">
										<li className="flex-w flex-t p-b-7">
											<span className="stext-102 cl3 size-205">
												Weight
											</span>

											<span className="stext-102 cl6 size-206">
												0.79 kg
											</span>
										</li>

										<li className="flex-w flex-t p-b-7">
											<span className="stext-102 cl3 size-205">
												Dimensions
											</span>

											<span className="stext-102 cl6 size-206">
												110 x 33 x 100 cm
											</span>
										</li>

										<li className="flex-w flex-t p-b-7">
											<span className="stext-102 cl3 size-205">
												Materials
											</span>

											<span className="stext-102 cl6 size-206">
												60% cotton
											</span>
										</li>

										<li className="flex-w flex-t p-b-7">
											<span className="stext-102 cl3 size-205">
												Color
											</span>

											<span className="stext-102 cl6 size-206">
												Black, Blue, Grey, Green, Red, White
											</span>
										</li>

										<li className="flex-w flex-t p-b-7">
											<span className="stext-102 cl3 size-205">
												Size
											</span>

											<span className="stext-102 cl6 size-206">
												XL, L, M, S
											</span>
										</li>
									</ul>
								</div>
							</div>
						</div>

						
						<div className="tab-pane fade" id="reviews" role="tabpanel">
							<div className="row">
								<div className="col-sm-10 col-md-8 col-lg-6 m-lr-auto">
									<div className="p-b-30 m-lr-15-sm">
										
										<div className="flex-w flex-t p-b-68">
											<div className="wrap-pic-s size-109 bor0 of-hidden m-r-18 m-t-6">
												<img src="images/avatar-01.jpg" alt="AVATAR"/>
											</div>

											<div className="size-207">
												<div className="flex-w flex-sb-m p-b-17">
													<span className="mtext-107 cl2 p-r-20">
														Ariana Grande
													</span>

													<span className="fs-18 cl11">
														<i className="zmdi zmdi-star"></i>
														<i className="zmdi zmdi-star"></i>
														<i className="zmdi zmdi-star"></i>
														<i className="zmdi zmdi-star"></i>
														<i className="zmdi zmdi-star-half"></i>
													</span>
												</div>

												<p className="stext-102 cl6">
													Quod autem in homine praestantissimum atque optimum est, id deseruit. Apud ceteros autem philosophos
												</p>
											</div>
										</div>
										
										
										<form className="w-full">
											<h5 className="mtext-108 cl2 p-b-7">
												Add a review
											</h5>

											<p className="stext-102 cl6">
												Your email address will not be published. Required fields are marked *
											</p>

											<div className="flex-w flex-m p-t-50 p-b-23">
												<span className="stext-102 cl3 m-r-16">
													Your Rating
												</span>

												<span className="wrap-rating fs-18 cl11 pointer">
													<i className="item-rating pointer zmdi zmdi-star-outline"></i>
													<i className="item-rating pointer zmdi zmdi-star-outline"></i>
													<i className="item-rating pointer zmdi zmdi-star-outline"></i>
													<i className="item-rating pointer zmdi zmdi-star-outline"></i>
													<i className="item-rating pointer zmdi zmdi-star-outline"></i>
													<input className="dis-none" type="number" name="rating"/>
												</span>
											</div>

											<div className="row p-b-25">
												<div className="col-12 p-b-5">
													<label className="stext-102 cl3" for="review">Your review</label>
													<textarea className="size-110 bor8 stext-102 cl2 p-lr-20 p-tb-10" id="review" name="review"></textarea>
												</div>

												<div className="col-sm-6 p-b-5">
													<label className="stext-102 cl3" for="name">Name</label>
													<input className="size-111 bor8 stext-102 cl2 p-lr-20" id="name" type="text" name="name"/>
												</div>

												<div className="col-sm-6 p-b-5">
													<label className="stext-102 cl3" for="email">Email</label>
													<input className="size-111 bor8 stext-102 cl2 p-lr-20" id="email" type="text" name="email"/>
												</div>
											</div>

											<button className="flex-c-m stext-101 cl0 size-112 bg7 bor11 hov-btn3 p-lr-15 trans-04 m-b-10">
												Submit
											</button>
										</form>
									</div>
								</div>
							</div>
						</div>
					</div>
                        </div>
                    </div> */}
                </div>
            </section>
            <Footer />
        </div>
    )
}

export default ProductDetails
