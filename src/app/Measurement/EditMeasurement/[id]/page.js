import Form from "../../measurement_component/Measurement_form"
 const EditMeasurement = ({params}) => 
{
     const {id}=  params;
    return(
        <>
        <Form customer_id={id}/>
        
        </>
    )
}
export default EditMeasurement;