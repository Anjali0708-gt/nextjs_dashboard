
import CustomerForm from "../../CustomerComponent/CustomerForm";
async function  Edit({params})
 {
    const {id}= await params;
  return (
    
    <>
    <CustomerForm CustomerId={id}/>
    </>
  )
}
export default Edit;