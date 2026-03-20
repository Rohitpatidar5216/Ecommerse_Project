import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { SIGNUP } from '../Utility/Constant'
import axios from 'axios';
import Header1 from '../Components/Header1';
import {useNavigate} from 'react-router-dom'
const SignUp = () => {
  const navigate = useNavigate()
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [mobile, setmobile] = useState("")
  const [state, setstate] = useState("")
  const [city, setcity] = useState("")
  const [pincode, setpincode] = useState("")
  const [gender, setgender] = useState("Male")


  const handleSubmit = (e) => {
    e.preventDefault()
    let params = {
      "name": name,
      "email": email,
      "password": password,
      "mobile": mobile,
      "state": state,
      "city": city,
      "pincode": pincode,
      "gender": gender
    }
    console.log(params)
    axios.post(SIGNUP, params)
      .then((response) => {
        console.log(response)
        alert(response.data.msg)
        navigate("/login")
      })
      .catch((err) => {
        console.log(err)
      })

  }

  return (
    <div>
      <Header1 />
      <section className="bg0 p-t-55 p-b-85">
        <div className="container" >
          <div className="flex-w flex-tr">
            <div className="size-210 p-lr-70 p-t-20 p-b-70 p-lr-15-lg w-full-md" style={{ margin: 'auto' }}>
              <form onSubmit={handleSubmit}>
                <h4 className="mtext-105 cl2 txt-center p-b-30">
                  SignUp
                </h4>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="text"
                    name="name"
                    required
                    onChange={(e) => setname(e.target.value)}
                    placeholder="Enter a Name"
                  />
                </div>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30"
                    required
                    type="email"
                    name="email"
                    placeholder="Enter a Email Address"
                    onChange={(e) => setemail(e.target.value)}
                  />

                </div>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30"
                    type="password"
                    name="password"
                    onChange={(e) => setpassword(e.target.value)}
                    placeholder="Enter a Password "
                  />
                </div>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="text"
                    name="mobile"
                    onChange={(e) => setmobile(e.target.value)}
                    placeholder="Enter a Mobile" />
                </div>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <select class="form-select" aria-label="Default select example"
                    name='state'
                    value={state}
                    onChange={(e) => setstate(e.target.value)}
                  >
                    <option selected>Select a State</option>
                    <option>M.P</option>
                    <option>Maharastra</option>
                  </select>
                </div>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <select class="form-select" aria-label="Default select example"
                    name='city'
                    value={city}
                    onChange={(e) => setcity(e.target.value)}
                  >
                    <option selected>Select a City</option>
                    <option>Indore</option>
                    <option>Ujjain</option>
                    <option>Mumbai</option>
                    <option>Pune</option>
                  </select>
                </div>

                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30"
                    type="text"
                    name='pincode'
                    onChange={(e) => setpincode(e.target.value)}
                    placeholder="Enter a Pincode" />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-evenly' }}>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      value="Male"
                      checked={gender === "Male"}
                      onChange={(e) => setgender(e.target.value)}

                      id="radio1" />
                    <label
                      className="form-check-label" htmlFor="flexRadioDefault1">
                      Male
                    </label>
                  </div>
                  <div>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      value="Female"
                      checked={gender === "Female"}
                      onChange={(e) => setgender(e.target.value)}

                      id="radio2" />
                    <label
                      className="form-check-label" htmlFor="flexRadioDefault1">
                      Female
                    </label>
                  </div>
                  <div>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      value="Other"
                      checked={gender === "Other"}
                      onChange={(e) => setgender(e.target.value)}
                      id="radio3" />
                    <label
                      className="form-check-label" htmlFor="flexRadioDefault1">
                      Other
                    </label>
                  </div>
                </div>
                <button className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer">
                  SignUp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default SignUp
