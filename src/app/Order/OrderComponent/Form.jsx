"use client";

import React, { useState } from "react";

export default function Form({orderId}) {
  const EditId= !!orderId;
  console.log(EditId)
  
  const [formData, setFormData] = useState({
    name: "",
    phn_no: "",
    gender: "",
    date: "",
    deliverdate: "",
    garment_type: "",
    fabric: "",
    quantity: "",
    color: "",
    style: "",
  });

  

  // Dropdown Data
  const genders = ["Male", "Female", "Kids"];

  const garments = [
    "Shirt",
    "T-Shirt",
    "Pant",
    "Jeans",
    "Suit",
    "Blazer",
    "Kurta",
    "Sherwani",
    "Lehenga",
    "Blouse",
    "Salwar Suit",
    "Skirt",
    "Frock",
  ];

  const fabrics = [
    "Cotton",
    "Linen",
    "Silk",
    "Denim",
    "Wool",
    "Rayon",
    "Polyester",
    "Velvet",
    "Khadi",
    "Satin",
  ];

  const styles = [
    "Regular Fit",
    "Slim Fit",
    "Loose Fit",
    "Formal",
    "Casual",
    "Traditional",
    "Party Wear",
    "Designer",
  ];

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (EditId) {
      console.log("data update");
      console.log(formData);
    } else {
      console.log("Create Order");
      console.log(formData);
    }
  };

  // Demo Edit Button
  const handleEdit = () => {
    

    setFormData({
      name: "Anjali",
      phn_no: "9876543210",
      gender: "Female",
      date: "2026-06-30",
      deliverdate: "2026-07-05",
      garment_type: "Suit",
      fabric: "Cotton",
      quantity: "2",
      color: "Blue",
      style: "Designer",
    });
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
  <h1 className="text-3xl font-bold text-center mb-8">
    {EditId ? "Edit Order" : "Create Order"}
  </h1>

  <form onSubmit={handleSubmit} className="space-y-5">
    {/* Customer Name */}
    <div>
      <label className="block mb-2 font-medium">Customer Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Phone */}
    <div>
      <label className="block mb-2 font-medium">Phone Number</label>
      <input
        type="text"
        name="phn_no"
        placeholder="Enter Phone Number"
        value={formData.phn_no}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Gender */}
    <div>
      <label className="block mb-2 font-medium">Gender</label>
      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select Gender</option>

        {genders.map((gender) => (
          <option key={gender} value={gender}>
            {gender}
          </option>
        ))}
      </select>
    </div>

    {/* Order Date */}
    <div>
      <label className="block mb-2 font-medium">Order Date</label>
      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Delivery Date */}
    <div>
      <label className="block mb-2 font-medium">Delivery Date</label>
      <input
        type="date"
        name="deliverdate"
        value={formData.deliverdate}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Garment */}
    <div>
      <label className="block mb-2 font-medium">Garment Type</label>
      <select
        name="garment_type"
        value={formData.garment_type}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select Garment</option>

        {garments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>

    {/* Fabric */}
    <div>
      <label className="block mb-2 font-medium">Fabric</label>
      <select
        name="fabric"
        value={formData.fabric}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select Fabric</option>

        {fabrics.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>

    {/* Quantity */}
    <div>
      <label className="block mb-2 font-medium">Quantity</label>
      <input
        type="number"
        name="quantity"
        placeholder="Enter Quantity"
        value={formData.quantity}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Color */}
    <div>
      <label className="block mb-2 font-medium">Color</label>
      <input
        type="text"
        name="color"
        placeholder="Enter Color"
        value={formData.color}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Style */}
    <div>
      <label className="block mb-2 font-medium">Style</label>
      <select
        name="style"
        value={formData.style}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select Style</option>

        {styles.map((item) => (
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

  <button
    onClick={handleEdit}
    className="w-full mt-4 bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
  >
    Demo Edit Data
  </button>
</div>
  );
}