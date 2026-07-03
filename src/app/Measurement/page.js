
import MeasurementTable from './measurement_component/Measurement_table'

 const Measurement = (dummydata) => {
  const Data = [
  {
    customer_id: "C001",
    chest: "40",
    waist: "34",
    shoulder: "18",
    sleeve_length: "24",
    neck: "15",
    shirt_length: "30",
    hip: "38",
    inseam: "32",
    thigh: "22",
    knee: "16",
    bottom: "14",
    notes: "Regular Fit",
    date: "2026-07-03",
  },
  {
    customer_id: "C002",
    chest: "38",
    waist: "32",
    shoulder: "17",
    sleeve_length: "23",
    neck: "14.5",
    shirt_length: "29",
    hip: "36",
    inseam: "31",
    thigh: "21",
    knee: "15",
    bottom: "13",
    notes: "Slim Fit",
    date: "2026-07-02",
  },
  {
    customer_id: "C003",
    chest: "42",
    waist: "36",
    shoulder: "19",
    sleeve_length: "25",
    neck: "16",
    shirt_length: "31",
    hip: "40",
    inseam: "33",
    thigh: "23",
    knee: "17",
    bottom: "15",
    notes: "Party Wear",
    date: "2026-07-01",
  },
  {
    customer_id: "C004",
    chest: "36",
    waist: "30",
    shoulder: "16",
    sleeve_length: "22",
    neck: "14",
    shirt_length: "28",
    hip: "35",
    inseam: "30",
    thigh: "20",
    knee: "14",
    bottom: "12",
    notes: "Casual Wear",
    date: "2026-06-30",
  },
  {
    customer_id: "C005",
    chest: "44",
    waist: "38",
    shoulder: "20",
    sleeve_length: "26",
    neck: "17",
    shirt_length: "32",
    hip: "42",
    inseam: "34",
    thigh: "24",
    knee: "18",
    bottom: "16",
    notes: "Loose Fit",
    date: "2026-06-29",
  },
];
  return (
    <>
    <MeasurementTable dummydata={Data}/>
    </>
  )
}

export default Measurement;