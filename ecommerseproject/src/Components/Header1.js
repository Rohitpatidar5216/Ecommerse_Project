import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { Link,NavLink } from 'react-router-dom'
import { C_URL } from '../Utility/Constant';
import {Container,Nav,Navbar} from 'react-bootstrap';

// const headerStyle = {
//     display: 'flex', position: 'fixed', top: 0,left:0, height:80, backgroundColor: 'white', width: '100%', justifyContent: 'space-evenly', padding: 5, zIndex: 1,fontSize:10, boxShadow: "0 0 10px rgba(0, 0, 0, 0.258)"
// }

const Header1 = () => {
    const [HeaderData, setHeaderData] = useState()
    const { isAuthenticated } = useSelector((state) => state.root);
    console.log(isAuthenticated)
    useEffect(() => {
        var token = localStorage.getItem("token")
        var role = localStorage.getItem("role")
        var email = localStorage.getItem("email")
        var name = localStorage.getItem("name")
        if ((token != null && role === "admin")) {
            return setHeaderData(
            // <div style={headerStyle}>
            //     <div className="menu-desktop">
            //         <ul className="main-menu">
            //             <li style={{color:'black',fontSize:16}}>
            //                 {email}
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "admin/"}>Home</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "admin/managecustomer"}>ManageCustomer</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "admin/changepassword"}>ChangePassword</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "admin/addproduct"}>Add Product</Link>
            //             </li>
                        
            //             <li>
            //                 <Link to={C_URL + "admin/editprofile"}>EditProfile</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "logout"}>Logout</Link>
            //             </li>

            //         </ul>
            //     </div>
            // </div>
            <Navbar expand="lg" className="bg-body-tertiary" style={{position:'fixed',top:0,left:0,width:'100%',zIndex:1}}>
            <Container>
                <Navbar.Brand href="#home">E-Commerse</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link>
                        <NavLink end to="/admin"
                                style={({ isActive }) => ({
                                    color: isActive ? "brown" : "black",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: "none",
                                    marginRight: "15px",
                                })}
                            >
                                Home
                            </NavLink>
                       
                        </Nav.Link>
                        <Nav.Link>
                    <NavLink to="/admin/managecustomer"
                                style={({ isActive }) => ({
                                    color: isActive ? "brown" : "black",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: "none",
                                    marginRight: "15px",
                                })}
                            >
                                ManageCustomers
                            </NavLink>
                            </Nav.Link>
                            <Nav.Link>
                        <NavLink to="/admin/changepassword"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    ChangePassword
                                </NavLink>
                                </Nav.Link>
                            <Nav.Link>
                    <NavLink to="/admin/addproduct"
                                style={({ isActive }) => ({
                                    color: isActive ? "brown" : "black",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: "none",
                                    marginRight: "15px",
                                })}
                            >
                                AddProduct
                            </NavLink>
                            </Nav.Link>  
                            <Nav.Link>
                    <NavLink to="/admin/editprofile"
                                style={({ isActive }) => ({
                                    color: isActive ? "brown" : "black",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: "none",
                                    marginRight: "15px",
                                })}
                            >
                                EditProfile
                            </NavLink>
                            </Nav.Link>  
                            
                                                       

                        <Nav.Link>
                        <NavLink to="/logout"
                                style={({ isActive }) => ({
                                    color: isActive ? "brown" : "black",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: "none",
                                    marginRight: "15px",
                                })}
                            >
                                Logout
                            </NavLink>
                            </Nav.Link> 
                            <Nav.Link>
                                <span style={{color:'black',fontWeight:'bold'}}>Welcome </span> 
                                <span style={{color:'brown',fontSize:16,fontWeight:'bold'}}>{name}</span> <br></br>
                                <span style={{color:'black',fontWeight:'bold'}}> Email: </span>
                                <span style={{color:'brown',fontSize:16,fontWeight:'bold'}}>{email}</span> 
                        
                        </Nav.Link>   
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
        )
        }
        else if ((token != null && role === "customer")) {
            return setHeaderData(
            // <div style={headerStyle}>
            //     <div className="menu-desktop">
            //         <ul className="main-menu">
            //     isAuthenticated        <span style={{fontSize:22}}>
            //                 Email:{email}
            //             </span>
            //             <li className="active-menu">
            //                 <Link to={C_URL + "customer"}>Home</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "customer/changepassword/"}>ChangePassword</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "customer/uploadprofilepic"}>View Profile</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "customer/editprofile"}>EditProfile</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "customer/myorders"}>MyOrders</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "customer/cart"}>Cart</Link>
            //             </li>
            //             <li>
            //                 <Link to={C_URL + "logout"}>Logout</Link>
            //             </li>

            //         </ul>
            //     </div>
            // </div>
            <Navbar expand="lg" className="bg-body-tertiary" style={{position:'fixed',top:0,left:0,width:'100%',zIndex:1}}>
                <Container>
                    <Navbar.Brand href="#home">E-Commerse</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link>
                            <NavLink end exact to="/customer"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    Home
                                </NavLink>
                           
                            </Nav.Link>
                            <Nav.Link>
                        <NavLink to="/customer/changepassword"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    ChangePassword
                                </NavLink>
                                </Nav.Link>
                                <Nav.Link>
                        <NavLink to="/customer/uploadprofilepic"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    ViewProfile
                                </NavLink>
                                </Nav.Link>  
                                <Nav.Link>
                        <NavLink to="/customer/editprofile"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    EditProfile
                                </NavLink>
                                </Nav.Link>  
                                <Nav.Link>
                        <NavLink to="/customer/myorders"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    MyOrders
                                </NavLink>
                                </Nav.Link>  
                                <Nav.Link>
                        <NavLink to="/customer/cart"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    Cart
                                </NavLink>
                                </Nav.Link>                            

                            <Nav.Link>
                            <NavLink to="/logout"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    Logout
                                </NavLink>
                                </Nav.Link> 
                                <Nav.Link>
                                    <span style={{color:'black',fontWeight:'bold'}}>Welcome </span> 
                                    <span style={{color:'brown',fontSize:16,fontWeight:'bold'}}>{name}</span> <br></br>
                                    <span style={{color:'black',fontWeight:'bold'}}> Email: </span>
                                    <span style={{color:'brown',fontSize:16,fontWeight:'bold'}}>{email}</span> 
                            
                            </Nav.Link>   
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        )
        }
        else {
            setHeaderData(
            // <div>
            //     <div style={headerStyle}>
            //         <div className="menu-desktop">
            //             <ul className="main-menu">
            //                 <li>
                                
            //                     <Link to={C_URL}>Index</Link>
            //                     <li>
                           
            //             </li>
                                
            //                 </li>
            //                 <li>
                                
            //                             <Link to={C_URL+"login"}>Login</Link>
            //                 </li>
            //             </ul>
            //         </div>
            //     </div>
            // </div>
            <Navbar expand="lg" className="bg-body-tertiary" style={{position:'fixed',top:0,left:0,width:'100%',zIndex:1}}>
                <Container>
                    <Navbar.Brand href="#home">E-Commerse</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link>
                            <NavLink end to="/"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    Index
                                </NavLink>
                            {/* <Link to={C_URL}>Index</Link> */}
                            </Nav.Link>
                            <Nav.Link>
                            <NavLink to="/login"
                                    style={({ isActive }) => ({
                                        color: isActive ? "brown" : "black",
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: "none",
                                        marginRight: "15px",
                                    })}
                                >
                                    Login
                                </NavLink>
                            {/* <Link to={C_URL+"login"}>Login</Link> */}
                                </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            )
        }
    }, [])
    return HeaderData
}

export default Header1
