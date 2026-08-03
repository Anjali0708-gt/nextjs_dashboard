"use client";


import {useState} from "react";
import {useParams,useRouter} from "next/navigation";
import API from "../Service/CustomerApi.jsx";


export default function ResetPasswordForm(){

const {token}=useParams();

const router=useRouter();


const [password,setPassword]=useState("");

const [message,setMessage]=useState("");



const handleSubmit=async(e)=>{

e.preventDefault();


try{


const res = await API.post(
`/reset-password/${token}`,
{
password
}
);



setMessage(res.data.message);



setTimeout(()=>{

router.push("/login");

},2000);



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

Reset Password

</h1>



<form onSubmit={handleSubmit}>


<input

type="password"

placeholder="New Password"

className="border p-2 w-full"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button

className="bg-green-600 text-white p-2 mt-4 w-full"

>

Reset Password

</button>


</form>



<p>
{message}
</p>


</div>

)

}