import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import React, { useEffect, useState } from 'react';
import { C_URL } from '../Utility/Constant';
import { Link, useNavigate,NavLink } from 'react-router-dom'

function Header2() {
    const [HeaderData, setHeaderData] = useState()
    useEffect(()=>{
        var token = localStorage.getItem("token")
        var role = localStorage.getItem("role")
        var email = localStorage.getItem("email")
        if ((token != null && role === "admin")) {
            setHeaderData(<Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    {/* <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand> */}
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#link">ManageCustomer</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>)
        } else if ((token != null && role === "customer")) {
            setHeaderData(<Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    {/* <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand> */}
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#link">ChangePassword</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>)
        } 
        else {
            setHeaderData(
            <Navbar expand="lg" className="bg-body-tertiary" style={{position:'fixed',top:0,left:0,width:'100%'}}>
                <Container>
                    <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link>
                            <NavLink to="/"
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
    },[])
    
    return HeaderData
}

export default Header2;