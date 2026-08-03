
'use client'
import Link from 'next/link'
import axios from 'axios';
import React,{useState,useEffect} from 'react'
import { CgPassword } from 'react-icons/cg';

const CustomerForm = ({CustomerId}) => {
    
     const editId=!!CustomerId;
     console.log(CustomerId)
     console.log(editId)
    const[formdata,setFormdata]=useState({
        name:"",
        email:"",
        phone:"",
        password:""
        
    });
      useEffect(()=>
      {
        if(editId)
        {
          fetchdata()
        }
      },[CustomerId])
const fetchdata = async () => {
  const res = await axios.get(
    `http://localhost:5000/api/Customer/${CustomerId}`
  );
  console.log(res.data)

  setFormdata({
    name: res.data.user.name || "",
    email: res.data.user.email || "",
    phone: res.data.user.phone || "",
    password: ""
  });
};
     function handleFormdata(e)
     {
             setFormdata({
        ...formdata,
        [e.target.name]: e.target.value
       })
     }
     async function handleSubmit(e)
     {
      e.preventDefault()

        if(editId)
        {
           
            console.log("Update Customer",formdata);
            setFormdata(formdata)
        }
        else{
async function handleSubmit(e) {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/Customer/signin",
      formdata
    );
      alert("Reset link sent successfully");

    console.log(res.data);
          setFormdata({
        name: "",
        email: "",
        phone: "",
        password: "",
      });


    
  } catch (err) {
    console.log(err.response?.status);
    console.log(err.response?.data);
    console.log(err.response?.config?.url);
  }
}   
        }
     }
  return (
    <>
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-xl p-8 border">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        {editId ? `Edit Customer` : "Add Customer"}
      </h1>

      <form action="" onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Name"
          name="name"
          value={formdata.name}
          onChange={handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        

        <input
          type="text"
          placeholder="Email"
          name="email"
          value={formdata.email}
          onChange={handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          value={formdata.phone}
          onChange={handleFormdata}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        
        />
       {editId ? (
  <Link href="/ForgetPassword">
        Forgot Password?
      </Link>

) : (
  <input 
    type="password" 
    placeholder="Enter password"
  />
)}

        <button onClick={()=>{console.log("button click")}}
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