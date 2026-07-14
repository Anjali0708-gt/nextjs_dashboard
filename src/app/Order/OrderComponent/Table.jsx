'use client';

import Link from "next/link";
import React, { useState } from "react";
import axios from "axios";

export const Table = ({ dummydata }) => {
  const [order, setorder] = useState(dummydata || []);

  const deleteUser = async (order_id) => {
    try {
      await axios.delete(`http://localhost:5000/api/order/${order_id}`);

      setorder((prev) =>
  prev.filter((item) => item._id !== order_id)
);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="p-8 bg-gray-100 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Orders</h1>

          <Link
            href="/Order/CreateOrder"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            + Add Order
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer Name</th>
                <th className="px-6 py-3">Article</th>
                <th className="px-6 py-3 text-center">Edit</th>
                <th className="px-6 py-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {order.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{item._id}</td>
                  <td className="px-6 py-4">{item.customerName}</td>
                  <td className="px-6 py-4">{item.phone}</td>

                  <td className="px-6 py-4 text-center">
                    <Link
                        href={`/Order/EditOrder/${item._id}`}

                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
                    >
                      Edit
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <button
 
  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
  onClick={() => deleteUser(item._id)}
>
  Delete
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};