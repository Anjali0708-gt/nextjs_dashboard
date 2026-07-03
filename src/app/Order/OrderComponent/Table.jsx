'use client'
import Link from "next/link";
import React, { useState } from "react";

export const Table = ({ dummydata }) => {

    const [order,setorder]= useState(dummydata);   
    function deleteOrder(order_id){ 
        console.log("iii")
    const DeleteUser= order.filter((item)=>item.order_id!==order_id);
    setorder(DeleteUser);
    }
  return (
    <>

<div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Orders</h1>

        <Link
          href="/Order/CreateOrder"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          + Add Order
        </Link>
      </div>

      {/* Table */}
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
            {order.map((order) => (
              <tr
                key={order.order_id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-6 py-4">{order.order_id}</td>
                <td className="px-6 py-4">{order.client_name}</td>
                <td className="px-6 py-4">{order.Artical}</td>

                <td className="px-6 py-4 text-center">
                                    <Link
                    href={`/Order/EditOrder/${order.order_id}`}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
                  >
                    Edit
                  </Link>

                </td>

                <td className="px-6 py-4 text-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md" onClick={()=>deleteOrder(order.order_id)}>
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
  )
}

