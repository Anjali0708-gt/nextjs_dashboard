"use client";

import Link from "next/link";
import React from "react";
import axios from "axios";

const CustomerTable = ({ Customer }) => {
  const [customerData, setCustomerData] = React.useState(Customer);

  async function deleteCustomer(customer_id) {
    try {
      
      await axios.delete(
  `http://localhost:5000/api/Customer/delete/${customer_id}`
);

      setCustomerData((prev) =>
        prev.filter((customer) => customer._id !== customer_id)
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-800">
          Customer Data
        </h1>

        <Link
          href="/Customer/CreateCustomer"
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white shadow hover:bg-blue-700 transition"
        >
          + Add Customer
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-lg">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-5 py-4 text-left font-semibold">Customer ID</th>
              <th className="px-5 py-4 text-left font-semibold">Name</th>
              <th className="px-5 py-4 text-left font-semibold">Email</th>
              <th className="px-5 py-4 text-left font-semibold">Phone</th>
              <th className="px-5 py-4 text-center font-semibold">Edit</th>
              <th className="px-5 py-4 text-center font-semibold">Delete</th>
              <th className="px-5 py-4 text-center font-semibold">
                Measurement
              </th>
            </tr>
          </thead>

          <tbody>
            {customerData.map((customer) => (
              <tr
                key={customer._id}
                className="border-t hover:bg-slate-50 transition"
              >
                <td className="px-5 py-4 text-sm">{customer._id}</td>
                <td className="px-5 py-4 font-medium">{customer.name}</td>
                <td className="px-5 py-4">{customer.email}</td>
                <td className="px-5 py-4">{customer.phone}</td>

                <td className="px-5 py-4 text-center">
                  <Link
                    href={`/Customer/EditCustomer/${customer._id}`}
                    className="rounded-md bg-yellow-500 px-4 py-2 text-sm font-medium hover:bg-yellow-600 transition"
                  >
                    Edit
                  </Link>
                </td>

                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => deleteCustomer(customer._id)}
                    className="rounded-md bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>

     <td className="px-5 py-4 text-center">
  <Link
    href={`/Measurement/AddMeasurement/${customer._id}`}
    className="inline-block  px-5 py-2 text-sm font-medium text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white"
  >
    Add Measurement
  </Link>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CustomerTable;