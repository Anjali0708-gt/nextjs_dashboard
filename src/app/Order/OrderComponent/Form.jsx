"use client";
import axios from "axios";
import React, { useState } from "react";

export default function Form({orderId}) {
  const EditId= !!orderId;
  console.log(EditId)
  
  const [formData, setFormData] = useState({
  customerName: "",
  phone: "",
  dressType: "",
  amount: "",
  orderDate: "",
  deliveryDate: "",
  status: "Pending",
});
  

  

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const statusList = [
  "Pending",
  "In Progress",
  "Complete",
  "Delivered",
];

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (EditId) {
      // Update Order
      const response = await axios.put(
        `http://localhost:5000/api/order/${orderId}`,
        formData
      );

      console.log(response.data);
    } else {
      // Create Order
      const response = await axios.post(
        "http://localhost:5000/api/order",
        formData
      );

      console.log(response.data);
    }
  } catch (error) {
    console.log(error);
  }
};
  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
  <h1 className="text-3xl font-bold text-center mb-8">
    {EditId ? "Edit Order" : "Create Order"}
  </h1>

  <form onSubmit={handleSubmit} className="space-y-5">

   <div>
  <label className="block mb-2 font-medium">Customer Name</label>
  <input
    type="text"
    name="customerName"
    placeholder="Enter Customer Name"
    value={formData.customerName}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

<div>
  <label className="block mb-2 font-medium">Phone Number</label>
  <input
    type="text"
    name="phone"
    placeholder="Enter Phone Number"
    value={formData.phone}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>    {/* Order Date */}
   {/* <div>
  <label className="block mb-2 font-medium">Dress Type</label>

   <select
    name="dressType"
    value={formData.dressType}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="">Select Dress</option>

    {garments.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </select>
</div> 
 */}

    <div>
  <label className="block mb-2 font-medium">Amount</label>

  <input
    type="number"
    name="amount"
    placeholder="Enter Amount"
    value={formData.amount}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

    <div>
  <label className="block mb-2 font-medium">Order Date</label>

  <input
    type="date"
    name="orderDate"
    value={formData.orderDate}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

   
    <div>
  <label className="block mb-2 font-medium">Delivery Date</label>

  <input
    type="date"
    name="deliveryDate"
    value={formData.deliveryDate}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

    <div>
  <label className="block mb-2 font-medium">Status</label>

  <select
    name="status"
    value={formData.status}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {statusList.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </select>
</div>

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      {EditId ? "Update Order" : "Create Order"}
    </button>
  </form>

  
</div>
  );
  
}