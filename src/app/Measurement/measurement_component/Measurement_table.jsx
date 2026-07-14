'use client'
import React from 'react'
import Link from 'next/link'
import axios from 'axios';

function MeasurementTable({ data }) {

  const [measurementData, setMeasurementData] = React.useState(data || []);


  async function deleteMeasurement(id) {
    const DeleteUser = await axios.delete(`http://localhost:5000/api/measurement/${id}`);
         setMeasurementData((prev) =>
    prev.filter((item) => item._id !== id)
  );
    console.log("deleteuser",DeleteUser)

  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Measurements
        </h1>

        <Link
          href="/Measurement/AddMeasurement"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          + Add Measurement
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-200">
        <table className="min-w-full text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-4">Customer ID</th>
              <th className="px-6 py-4">Chest</th>
              <th className="px-6 py-4">Waist</th>
              <th className="px-6 py-4">Shoulder</th>
              <th className="px-6 py-4">Sleeve Length</th>
              {/* <th className="px-6 py-4 text-center">Details</th> */}
              <th className="px-6 py-4 text-center">Edit</th>
              <th className="px-6 py-4 text-center">Delete</th>
            </tr>
          </thead>

          <tbody>
            {measurementData.map((customer) => {
              

              return (
              <tr
                key={customer._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">{customer._id}</td>
                <td className="px-6 py-4">{customer.chest}</td>
                <td className="px-6 py-4">{customer.waist}</td>
                <td className="px-6 py-4">{customer.shoulder}</td>
                <td className="px-6 py-4">{customer.sleeve_length}</td>
{/* 
                <td className="px-6 py-4 text-center">
                  <Link
                    href={`/Measurement/MeasurementDetails/${customer._id}`}
                    className="bg-indigo-500 hover:bg-indigo-600 text-black px-4 py-2 rounded-md transition"
                  >
                    View
                  </Link>
                </td> */}

                <td className="px-6 py-4 text-center">
                  <Link
                    href={`/Measurement/EditMeasurement/${customer._id}`}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
                  >
                    Edit
                  </Link>
                </td>

                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => deleteMeasurement(customer._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
              );
            })}

            {measurementData.length === 0 && (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-6 text-gray-500"
                >
                  No measurements found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default MeasurementTable;