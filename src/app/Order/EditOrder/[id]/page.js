// import { Params}  from "next/navigation"
import Form from "../../OrderComponent/Form";



 function Edit({ params }) {
  const {id}=  params;
  return(
    <>
      
      <Form orderId={id} />
    </>
  )
}

export default Edit