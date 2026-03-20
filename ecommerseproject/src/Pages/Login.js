import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { SIGNUP,LOGIN } from '../Utility/Constant'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'
import {useSelector,useDispatch} from 'react-redux'
import Header1 from '../Components/Header1';
import Header2 from '../Components/Header2';

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(email, password)
    
    let obj = {
      "email": email,
      "password": password
    }
    axios.post(LOGIN,obj)
    .then((response)=>{
      console.log("Response:==>",response)
      const {status,token} = response.data
      const {role,_id,email,name} = response.data.record
      if (status===true) {
          localStorage.setItem("_id",_id)
          localStorage.setItem("email",email)
          localStorage.setItem("token",token)
          localStorage.setItem("role",role)
          localStorage.setItem("name",name)
          if (response.data.record.status===1) {
             if (role==="customer") {
              dispatch({ type: "login" })
              navigate('/customer')
             }else if(role==="admin"){
              dispatch({ type: "login" })
              navigate('/admin')
             }
          } else {
              alert("Please contact admin to verify customer")
          }
      }
  })
  .catch((error)=>{
      console.log(error)
      alert(error.response.data.msg)
  })
  }
  return (
    <div>
      <Header1 />
      {/* <Header2 /> */}
      <section class="bg0 p-t-55 p-b-85">
        <div class="container" >
          <div class="flex-w flex-tr">
            <div class="size-210 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md" style={{ margin: 'auto' }}>
              <form onSubmit={handleSubmit}>
                <h4 class="mtext-105 cl2 txt-center p-b-30">
                  Login
                </h4>
                <div class="bor8 m-b-20 how-pos4-parent">
                  <input
                    class="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="text" 
                    name="email"
                    onChange={(e) => setemail(e.target.value)}
                    placeholder="Your Email Address" 
                    
                    />
                
                </div>
                <div class="bor8 m-b-20 how-pos4-parent">
                  <input
                    class="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="password" 
                    name="password" placeholder="Your Password "
                    onChange={(e) => setpassword(e.target.value)}
                    />
                 
                </div>

                <Link style={{color:'black'}} 
                className='p-l-290'
                to="/sendemail"
                >Forgot Password?</Link>  
                
                <button class="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer" style={{marginTop:20}}>
                  LogIn
                </button>
              </form><br></br>
              <center>
              <label style={{color:'black'}}>Don't have an Account? <Link class="bor1" to="/signup">SignUp</Link>
              </label>
              </center>
              {/* <button 
              class="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
              onClick={()=> navigate("/signup")}
              >
                  
                </button> */}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Login
