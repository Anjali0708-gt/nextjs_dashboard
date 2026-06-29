import React from "react";
import Link from "next/link";

const Order = () => {
  const orderdata = [
    {
      order_id: 1,
      Artical: "Shirt",
      client_name: "Urvind",
    },
    {
      order_id: 2,
      Artical: "T-Shirt",
      client_name: "Muskan",
    },
    {
      order_id: 98,
      Artical: "Shirt",
      client_name: "Anjali",
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Orders</h1>

        <Link
          href="/orders/create"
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
            {orderdata.map((order) => (
              <tr
                key={order.order_id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-6 py-4">{order.order_id}</td>
                <td className="px-6 py-4">{order.client_name}</td>
                <td className="px-6 py-4">{order.Artical}</td>

                <td className="px-6 py-4 text-center">
                  <Link
                    href={`/orders`}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
                  >
                    Edit
                  </Link>
                </td>

                <td className="px-6 py-4 text-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Order;