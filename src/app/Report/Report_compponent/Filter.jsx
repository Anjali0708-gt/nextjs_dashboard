import React from 'react'

const Filter = () => {
    const[filterdata,setfilterdata]=React.useState(
        {
            name:"",
            Date_from:"",
            Date_to:"",
            status:"",
        }
    )
      function handleSubmit()
      {
        console.log("show filter data")
      }
  return (
    <>
      <div>Filter</div>
      <form action="" onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" value={filterdata.name} onChange={(e) => setfilterdata({...filterdata, name: e.target.value})} />
      <input type="text" placeholder="Date from" value={filterdata.Date_from} onChange={(e) => setfilterdata({...filterdata, Date_from: e.target.value})} />
      <input type="text" placeholder="Date to" value={filterdata.Date_to} onChange={(e) => setfilterdata({...filterdata, Date_to: e.target.value})} />
        <select value={filterdata.status} onChange={(e) => setfilterdata({...filterdata, status: e.target.value})}>
          <option value="">Select Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button type="submit">filter data</button>
         </form>
    </>
  )
}

export default Filter