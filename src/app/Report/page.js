import React from 'react'
import ReportFilter from './Report_compponent/ReportFilter'
import Link from 'next/link'
import Filter from './Report_compponent/Filter'
const Report = () => {
  const Reportdata = [
    {
      customer_id:1,
      customer_name:"mohit",
      status:"pending",
      date:"30 june 2026",
    },
    {
      customer_id:10,
      customer_name:"muskan",
      status:"pending",
      date:"13 feb 2026",
    }
  ]
  return (
    <>
      <h1>Report</h1>
      <button onClick= {()=>{<Filter/>}}>filter data</button>
      <ReportFilter reportdata={Reportdata} />
      </>
  )
}
export default Report

