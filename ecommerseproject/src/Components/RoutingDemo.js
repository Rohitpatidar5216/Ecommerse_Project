import React from 'react'
import { BrowserRouter as Router, Route, Routes, Link, Navigate, useNavigate } from 'react-router-dom'

import { useSelector } from 'react-redux';
import Login from '../Pages/Login';
import SignUp from '../Pages/SignUp';
import ProtectedRoute from '../Pages/ProtectedRoute';
import Header from './Header';
import CustomerEditProfile from '../Pages/CustomerEditProfile';
import AdminDashboard from '../Pages/AdminDashboard';
import Index from '../Pages/Index';
import ProductDetails from '../Pages/ProductDetails';
import Customer from '../Pages/Customer';
import Logout from '../Pages/Logout';
import ManageCustomer from '../Pages/ManageCustomer';
import ChangePassword from '../Pages/ChangePassword';
import UploadProfilePic from '../Pages/UploadProfilePic';
import EditProfile from '../Pages/EditProfile';
import CustomerChangePassword from '../Pages/CustomerChangePassword';
import CustomerUploadProfilePic from '../Pages/CustomerUploadProfilePic';
import Cart from '../Pages/Cart';
import Header1 from './Header1';
import AddProduct from '../Pages/AddProduct';
import MakePayment from '../Pages/MakePayment';
import PaymentSuccess from '../Pages/PaymentSuccess';
import MyOrders from '../Pages/MyOrders';
import ViewOrders from '../Pages/ViewOrders';
import SendEmail from '../Pages/SendEmail';
import Header2 from './Header2';
import ForgotPassword from '../Pages/ForgotPassword';

const RoutingDemo = () => {
    const { isAuthenticated } = useSelector((state) => state.root);
    console.log(isAuthenticated)
    var role = localStorage.getItem("role")
    console.log(role)
    return (
        <Router>
            {/* <Header1 /> */}
            {/* <Header2 /> */}
            <Routes>
                <Route path='/' element={<Index />}></Route>

                <Route path='/productdetails/:id' element={<ProductDetails />}></Route>

                <Route path='/login'
                    element={
                        isAuthenticated ?
                            (role === "admin" ?
                                <Navigate
                                    to="/admin" /> : <Navigate
                                    to="/customer" />) :

                            <Login />}></Route>


                <Route path='/logout' element={<Logout />}></Route>
                <Route path='/signup' element={
                    isAuthenticated ?
                        (role === "admin" ?
                            <Navigate
                                to="/admin" /> : <Navigate
                                to="/customer" />) :
                        <SignUp />}></Route>

                <Route path='/sendemail' element={<SendEmail />}></Route>
                <Route path='/forgotpassword' element={<ForgotPassword />}></Route>


                <Route path="/customer"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <Customer />
                        </ProtectedRoute>
                    } />


                <Route path="/customer/editprofile"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <CustomerEditProfile />
                        </ProtectedRoute>
                    }
                />

                <Route path="/customer/changepassword"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <CustomerChangePassword />
                        </ProtectedRoute>
                    } />


                <Route path="/customer/uploadprofilepic"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <CustomerUploadProfilePic />
                        </ProtectedRoute>
                    } />


                <Route path="/customer/cart"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <Cart />
                        </ProtectedRoute>
                    }

                />
                <Route path="/customer/makepayment"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <MakePayment />
                        </ProtectedRoute>
                    }
                />
                <Route path="/customer/paymentsuccess"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <PaymentSuccess />
                        </ProtectedRoute>
                    }

                />
                <Route path="/customer/myorders"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={false}
                        >
                            <MyOrders />
                        </ProtectedRoute>
                    } />



                <Route path="/admin"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <AdminDashboard />
                        </ProtectedRoute>

                    } />
                <Route path="/admin/managecustomer"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <ManageCustomer />
                        </ProtectedRoute>

                    } />
                <Route path="/admin/changepassword"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <ChangePassword />
                        </ProtectedRoute>

                    } />
                <Route path="/admin/vieworders"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <ViewOrders />
                        </ProtectedRoute>
                    } />
                <Route path="/admin/uploadprofilepic"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <UploadProfilePic />
                        </ProtectedRoute>
                    } />

                <Route path="/admin/editprofile"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <EditProfile />
                        </ProtectedRoute>
                    } />

                <Route path="/admin/addproduct"
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            isAdmin={role === "admin" ? true : false}
                            adminRoute={true}
                        >
                            <AddProduct />
                        </ProtectedRoute>
                    } />


            </Routes>
        </Router>
    );
}

export default RoutingDemo
