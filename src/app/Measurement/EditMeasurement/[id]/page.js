import Form from "../../measurement_component/Measurement_form"
 const EditMeasurement = async(params) => 
{
     const {id}= await params;
    return(
        <>
        <Form MeasurementId={id}/>
        
        </>
    )
}
export default EditMeasurement;