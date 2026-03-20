import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer';
import Header1 from '../Components/Header1';
import { MANAGE_CUSTOMER,VERIFY_CUSTOMER,DELETE_CUSTOMER } from '../Utility/Constant'
import axios from 'axios';
import { useNavigate} from 'react-router-dom'

const ManageCustomer = () => {
  const navigate = useNavigate()
  const [customerList, setcustomerList] = useState([])

  useEffect(() => {
    getCustomerList()
  }, [])

  const getCustomerList=()=>{
    axios.get(MANAGE_CUSTOMER)
      .then((response) => {
        console.log(response.data.list)
        setcustomerList(response.data.list)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const handleCustomerVerify=(gId)=>{ 
    var url = VERIFY_CUSTOMER+gId+"&s=verify"
    console.log(url)
    axios.put(url)
    .then((response)=>{
      console.log(response)
      getCustomerList()
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  const handleCustomerBlock=(gId)=>{ 
    var url = VERIFY_CUSTOMER+gId+"&s=block"
    console.log(url)
    axios.put(url)
    .then((response)=>{
      console.log(response)
      getCustomerList()
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  const handleCustomerDelete=(gId)=>{ 
    if (window.confirm('Are you sure you want to delete customer')) {
      var url = DELETE_CUSTOMER+gId
      console.log(url)
      axios.put(url)
      .then((response)=>{
        console.log(response)
        alert(response.data.msg)
        getCustomerList()
      })
      .catch((err)=>{
        console.log(err)
      })
  } else {
      // Do nothing!
  }
   
  }

  const handleCustomerOrder=(gId)=>{
    navigate('/admin/vieworders',{state:{c_id:gId}})
  }

  return (
    <div>
      <Header1 />
      <h4 className="mtext-105 cl2 txt-center p-b-30" style={{ marginTop: 90 }}>
        Manage Customer
      </h4>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="m-r--38 m-lr-0-xl">
              <div>
                {customerList.length > 0 ?
                  <table className="table-shopping-cart">
                    <tr className="table_head">
                      <th className="column-1">S.No</th>
                      <th className="column-1">Name</th>
                      <th className="column-1">Email</th>
                      <th className="column-1">Mobile</th>
                      <th className="column-1">Gender</th>
                      <th className="column-1">Address</th>
                      <th className="column-1" style={{ textAlign: 'center' }}
                        colSpan={3}
                      >Action</th>
                    </tr>
                    {customerList.map((customer, index) =>
                      customer.role === "customer" ?
                        <tr className="table_row" key={index}>
                          <td className="column-1">
                            {index}
                          </td>
                          <td className="column-1">
                            <div className="how-itemcart1">
                              {customer.name}
                            </div>
                          </td>
                          <td className="column-1">{customer.email}</td>
                          <td className="column-1">{customer.mobile}</td>
                          <td className="column-1">
                            {customer.gender}
                          </td>
                          <td className="column-1">
                            {customer.city} {customer.state} {customer.pincode}
                          </td>
                          <td className="column-1">
                            {customer.status === 1 ?
                              <button
                                className="flex-c-m stext-101 cl0 size-116 bg12 bor14 p-lr-15 trans-04 pointer"
                                type='button'
                                onClick={() => handleCustomerBlock(customer._id)}
                              >
                                Block
                              </button> : <button
                                className="flex-c-m stext-101 cl0 size-116 bg11 bor14 p-lr-15 trans-04 pointer"
                                type='button'
                                 onClick={() => handleCustomerVerify(customer._id)}
                              >
                                Verify
                              </button>}
                          </td>
                          <td className="column-1">
                            <button
                              className="flex-c-m stext-101 cl0 size-116 bg10 bor14 p-lr-15 trans-04 pointer"
                              type='button'
                            onClick={() => handleCustomerDelete(customer._id)}
                            >
                              Delete
                            </button>
                          </td>
                          <td className="column-1">
                            <button
                              className="flex-c-m stext-101 cl0 size-116 bg5 bor14 p-lr-15 trans-04 pointer"
                              type='button'
                            onClick={() => handleCustomerOrder(customer._id)}
                            >
                              View Orders
                            </button>
                          </td>
                        </tr> : null
                    )}
                  </table> : <div>
                    <h3 style={{ textAlign: 'center' }}>No  Record Found</h3><br></br></div>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ManageCustomer
