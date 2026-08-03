"use client";

import {useState} from "react";
import API from "../Service/CustomerApi.jsx";


export default function ForgotPasswordForm(){

const [email,setEmail]=useState("");
const [message,setMessage]=useState("");



const handleSubmit=async(e)=>{

e.preventDefault();


try{

const res = await API.post(
"/forgetPassword",
{
email
}
);


setMessage(res.data.message);


}
catch(error){

setMessage(
error.response?.data?.message ||
"Something went wrong"
);

}

}



return(

<div className="w-96 p-6 border rounded">

<h1 className="text-xl font-bold mb-4">
Forgot Password
</h1>


<form onSubmit={handleSubmit}>


<input

type="email"

placeholder="Enter Email"

className="border p-2 w-full"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>


<button

className="bg-blue-600 text-white p-2 mt-4 w-full"

>

Send Reset Link

</button>


</form>


<p>
{message}
</p>


</div>

)

}