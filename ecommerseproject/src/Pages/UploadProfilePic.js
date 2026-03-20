import React,{useState,useEffect} from 'react'
import Header1 from '../Components/Header1'
import Footer from '../Components/Footer'
import {UPLOAD_PROFILE_PIC} from '../Utility/Constant'
import axios from 'axios'

const UploadProfilePic = () => {

  const [upload_doc, setupload_doc] = useState("")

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
      })
      .catch((err) => {
        console.log(err)
      })
  }


  return (
    <div>
        <Header1 />
        <h1 ></h1>
        <section class="bg0 p-t-104 p-b-116" style={{marginTop:80}}>
        <div class="container" >
          <div class="flex-w flex-tr">
            <div class="size-210 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md" style={{ margin: 'auto' }}>
              <form onSubmit={handleSubmit}>
                <h4 class="mtext-105 cl2 txt-center p-b-30">
                Upload Profile Pic
                </h4>
                <div class="bor8 m-b-20 how-pos4-parent">
                  <input
                    class="stext-105 cl2 plh3 size-116 p-l-62 p-r-30" 
                    type="file" 
                    onChange={saveFile}
                    name='upload_doc'
                    />
                
                </div>
                
                <button class="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer">
                  Upload
                </button>
              </form><br></br>
             
            </div>
          </div>
        </div>
      </section>
        <Footer />
    </div>
  )
}

export default UploadProfilePic
