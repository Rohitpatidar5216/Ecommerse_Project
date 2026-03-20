import React, { useEffect, useState } from 'react'
import Header1 from '../Components/Header1'
import Footer from '../Components/Footer'
import axios from 'axios';
import { EDIT_PROFILE, CUSTOMER_DETAILS } from '../Utility/Constant'

const CustomerEditProfile = () => {
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [mobile, setmobile] = useState("")
  const [state, setstate] = useState("")
  const [city, setcity] = useState("")
  const [pincode, setpincode] = useState("")
  const [gender, setgender] = useState("Male")

  useEffect(() => {
    getCustomerDetails()
  }, [])

  const getCustomerDetails = () => {
    var cid = localStorage.getItem("_id")
    axios.get(CUSTOMER_DETAILS + cid)
      .then((response) => {
        console.log(response.data.record)
        const { email, gender, mobile, name,city, pincode, state } = response.data.record
        setemail(email)
        setgender(gender)
        setmobile(mobile)
        setname(name)
        setcity(city)
        setpincode(pincode)
        setstate(state)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    let params = {
      "name": name,
      "mobile": mobile,
      "state": state,
      "city": city,
      "pincode": pincode,
      "gender": gender
    }
    console.log(params)
    var c_id = localStorage.getItem("_id")
    var token = localStorage.getItem("token")

    axios.put(EDIT_PROFILE + c_id, params, {
      'headers': {
        'Authorization': 'Bearer ' + token
      }
    })
      .then((response) => {
        console.log(response.data)
        alert(response.data.msg)
      })
      .catch((error) => {
        console.log(error)
        alert(error.response.data.msg)
      })
  }


  return (
    <div>
      <Header1 />
      <section className="bg0 p-t-50 p-b-85">
        <div className="container" >
          <div className="flex-w flex-tr">
            <div className="size-210 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md" style={{ margin: 'auto' }}>
              <form onSubmit={handleSubmit}>
                <h4 className="mtext-105 cl2 txt-center p-b-10">
                  Edit Profile
                </h4>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="text"
                    name="name"
                    required
                    value={name}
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
                    value={email}
                    disabled
                    placeholder="Enter a Email Address"
                    onChange={(e) => setemail(e.target.value)}
                  />

                </div>

                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" type="text"
                    name="mobile"
                    value={mobile}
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
                    value={pincode}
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
                <button className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
                type='submit'
                >
                  EDIT PROFILE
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

export default CustomerEditProfile
