
import MeasurementTable from './measurement_component/Measurement_table'
import axios from 'axios'
const getall=async()=>
{
  const res= await axios.get('http://localhost:5000/api/measurement')
  return res.data;
}
 const Measurement = async() => {
  const Data=await getall()
  return (
    <>
    <MeasurementTable data={Data.measurements}/>
    </>
  )
}

export default Measurement;