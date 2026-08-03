"use client";
import axios from "axios";

import React, { useState,useEffect } from "react";

export default function Measurement_form({ customer_id: customerId }) {
  const EditId = Boolean(customerId);

  const [formData, setFormData] = useState({
    customer_id: customerId || "",
    chest: "",
    waist: "",
    shoulder: "",
    sleeve_length: "",
    neck: "",
    shirt_length: "",
    hip: "",
    inseam: "",
    thigh: "",
    knee: "",
    bottom: "",
    notes: "",
    date: "",
  });

  useEffect(() => {
  if (EditId) {
    fetchData();
  }
}, [customerId]);


const fetchData = async () => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/measurement/${customerId}`
    );

    console.log(res.data);

    const measurement = res.data.measurement || res.data;

    setFormData({
      customer_id: measurement._id || "",
      chest: measurement.chest || "",
      waist: measurement.waist || "",
      shoulder: measurement.shoulder || "",
      sleeve_length: measurement.sleeve_length || "",
      neck: measurement.neck || "",
      shirt_length: measurement.shirt_length || "",
      hip: measurement.hip || "",
      inseam: measurement.inseam || "",
      thigh: measurement.thigh || "",
      knee: measurement.knee || "",
      bottom: measurement.bottom || "",
      notes: measurement.notes || "",
      date: measurement.date
        ? measurement.date.split("T")[0]
        : "",
    });

  } catch (err) {
    console.log(err);
  }
};
  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (EditId) {
      const res = await axios.put(
        `http://localhost:5000/api/measurement/${customerId}`,
        formData
      );

      console.log(res.data);
    } else {
      const res = await axios.post(
        "http://localhost:5000/api/measurement/add",
        formData
      );

      console.log(res.data);
    }
  } catch (err) {
    console.log(err);
  }
};
  
  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        {EditId ? "Edit Measurement" : "Add Measurement"}
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">

        <div>
          <label className="block mb-2 font-medium">Customer ID</label>
          <input
            type="text"
            name="customer_id"
            value={formData.customer_id}
            readOnly
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Chest</label>
          <input
            type="number"
            name="chest"
            value={formData.chest}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Waist</label>
          <input
            type="number"
            name="waist"
            value={formData.waist}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Shoulder</label>
          <input
            type="number"
            name="shoulder"
            value={formData.shoulder}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Sleeve Length</label>
          <input
            type="number"
            name="sleeve_length"
            value={formData.sleeve_length}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Neck</label>
          <input
            type="number"
            name="neck"
            value={formData.neck}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Shirt Length</label>
          <input
            type="number"
            name="shirt_length"
            value={formData.shirt_length}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Hip</label>
          <input
            type="number"
            name="hip"
            value={formData.hip}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Inseam</label>
          <input
            type="number"
            name="inseam"
            value={formData.inseam}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Thigh</label>
          <input
            type="number"
            name="thigh"
            value={formData.thigh}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Knee</label>
          <input
            type="number"
            name="knee"
            value={formData.knee}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Bottom</label>
          <input
            type="number"
            name="bottom"
            value={formData.bottom}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div className="col-span-2">
          <label className="block mb-2 font-medium">Measurement Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div className="col-span-2">
          <label className="block mb-2 font-medium">Notes</label>
          <textarea
            name="notes"
            rows="4"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          ></textarea>
        </div>

        <div className="col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {EditId ? "Update Measurement" : "Save Measurement"}
          </button>
        </div>
      </form>

     
    </div>
  );
}