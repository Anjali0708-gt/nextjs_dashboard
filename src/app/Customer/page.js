
import axios from "axios";
import CustomerTable from "./CustomerComponent/CustomerTable";
const getdata=async()=>
  {   try{

  
      const res=await axios.get(`http://localhost:5000/api/Customer`)
      console.log("datt....",res.data)
      return res.data;
  }
  catch (e) {
    console.log("Message:", e.message);

    if (e.response) {
        console.log("Status:", e.response.status);
        console.log("Response:", e.response.data);
    }

    return { users: [] };
}
  }
 const Customer =async () => {
  const customerData=await getdata()
  return (
    
    <>
    <CustomerTable Customer={customerData.users} />
    </>
  )
}
export default Customer;
