import Form from "../../measurement_component/Measurement_form"
 const EditMeasurement = async({params}) => 
{
     const {id}= await params;
    return(
        <>
        <Form customer_id={id}/>
        
        </>
    )
}
export default EditMeasurement;