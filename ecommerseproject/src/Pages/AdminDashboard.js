import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer';
import Header1 from '../Components/Header1';
import { CUSTOMER_DETAILS, CUSTOMER_PIC, C_URL, PRODUCT_LIST, UPLOAD_PROFILE_PIC } from '../Utility/Constant'
import axios from 'axios';
const AdminDashboard = () => {
  const [details, setdetails] = useState({})
  const [profilepic, setprofilepic] = useState("")
  const [upload_doc, setupload_doc] = useState("")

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
  const getCustomerPic = () => {
    var cid = localStorage.getItem("_id")
    axios.get(CUSTOMER_PIC + cid)
      .then((response) => {
        console.log(response.data.record[0])
        setprofilepic(response.data.record[0].upload_doc)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    getCustomerDetails()
    getCustomerPic()
  }, [])


  const saveFile = (e) => {
    console.log(e.target.files.length)
    console.log(e.target.files[0])
    setupload_doc(e.target.files[0])
  }


  const handleSubmit = (e) => {

    e.preventDefault()
    var _id = localStorage.getItem("_id")
    console.log(_id)
    console.log("this is uploaddoc", upload_doc)

    const formdata = new FormData()
    formdata.append("customer_id", _id)
    formdata.append("upload_doc", upload_doc)
    axios.post(UPLOAD_PROFILE_PIC, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then((response) => {
        console.log(response)
        alert("Profile Pic Uploaded Successfully!!!")
        setupload_doc("")
        getCustomerPic()
      })
      .catch((err) => {
        console.log(err)
      })
  }


  return (
    <div>
      <Header1 />
      <section className="bg0 p-t-80 p-b-100" >
        <div className="container">
          <div className="row">
            <div className="order-md-2 col-md-7 col-lg-8 p-b-30">
              <div className="p-t-7 p-l-85 p-l-15-lg p-l-0-md">
                <h3 className="mtext-111 cl2 p-b-16">
                  Admin Details
                </h3>
                <div className="bor16 p-l-29 p-b-9 m-t-22">
                  <p className="stext-114 cl6 p-r-40 p-b-11">
                    Name: {details.name}<br></br>
                    Email:{details.email}<br></br>
                    Mobile:{details.mobile}<br></br>
                    Gender:{details.gender}<br></br>
                    Address:{details.city}&nbsp;{details.state}&nbsp;{details.pincode}
                  </p>
                </div>
              </div>
            </div>

            <div className="order-md-1 col-11 col-md-5 col-lg-4 m-lr-auto p-b-10">
              <div className="hov-img0">
                <img src={profilepic} />
              </div>
              <div className="flex-w flex-tr">
            <div>
              <form onSubmit={handleSubmit}>
                <h4 className="mtext-105 cl2 txt-center p-b-30">
                Upload Profile Pic
                </h4>
                <div className="bor8 m-b-20 how-pos4-parent">
                  <input
                    className="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" 
                    type="file" 
                    onChange={saveFile}
                    name='upload_doc'
                    />
                
                </div>
                
                <button className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer">
                  Upload
                </button>
              </form><br></br>
             
            </div>
          </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default AdminDashboard
