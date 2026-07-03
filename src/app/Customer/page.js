
import CustomerTable from "./CustomerComponent/CustomerTable";

 const Customer = () => {
  const dummydata=[
      {
        customer_id: 1,
        name: "Urvind",
        email: "urvind@example.com",
        phone: "1234567890",
      },
      {
        customer_id: 2,
        name: "Muskan",
        email: "muskan@example.com",
        phone: "0987654321",
      }
    ]
  return (
    
    <>
    <CustomerTable data={dummydata}/>
    </>
  )
}
export default Customer;
