'use client'
import React,{useState} from 'react'

const CustomerForm = ({CustomerId}) => {

     const editId=!!CustomerId;
    const[formdata,setFormdata]=useState({
        name:"",
        email:"",
        phone:"",
        
    });
     function handleFormdata(e)
     {
       setFormdata({
        ...formdata,
        [e.target.name]: e.target.value
       })
     }
     function handleSubmit()
     {
        if(editId)
        {
            console.log("Update Customer",formdata);
            setFormdata(formdata)
        }
        else{
            console.log("Add Customer",formdata);
            setFormdata(formdata)
        }
     }
  return (
    <>
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-8 border">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        {editId ? `Edit Customer` : "Add Customer"}
      </h1>

      <form action="" onSubmit={()=>handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Name"
          name="name"
          value={formdata.name}
          onChange={()=> handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Email"
          name="email"
          value={formdata.email}
          onChange={()=> handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          value={formdata.phone}
          onChange={()=> handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          {editId ? "Update Customer" : "Add Customer"}
        </button>

      </form>
    </div>
    </>
  )
}

export default CustomerForm