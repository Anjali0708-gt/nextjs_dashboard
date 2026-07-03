// import { Params}  from "next/navigation"
import Form from "../../OrderComponent/Form";



 async function Edit({ params }) {
  const {id}= await params;
  return(
    <>
      
      <Form orderId={id} />
    </>
  )
}

export default Edit