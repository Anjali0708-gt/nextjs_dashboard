'use client'
import Link from 'next/link'
import React from 'react'

const CustomerTable = ({ data }) => {
    const [customerData, setCustomerData] = React.useState(data);

    function deleteCustomer(customer_id) {
        const updateCustomer = customerData.filter(
            (state) => state.customer_id !== customer_id
        );
        setCustomerData(updateCustomer);
    }

    return (
        <>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Customer Data
            </h1>

            
        <div className="flex justify-end mb-4">
  <Link
    href="/Customer/CreateCustomer"
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
  >
    + Add Customer
  </Link>
</div>

            <table className="w-full text-left mt-4 border border-gray-200 rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th className="py-3 px-5 font-semibold border-b">Customer ID</th>
                        <th className="py-3 px-5 font-semibold border-b">Name</th>
                        <th className="py-3 px-5 font-semibold border-b">Email</th>
                        <th className="py-3 px-5 font-semibold border-b">Phone</th>
                        <th className="py-3 px-5 font-semibold border-b">Edit</th>
                        <th className="py-3 px-5 font-semibold border-b">Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {customerData.map((customer) => (
                        <tr
                            key={customer.customer_id}
                            className="border-b hover:bg-gray-50 transition duration-150"
                        >
                            <td className="py-3 px-5">{customer.customer_id}</td>

                            <td className="py-3 px-5">{customer.name}</td>

                            <td className="py-3 px-5">{customer.email}</td>

                            <td className="py-3 px-5">{customer.phone}</td>

                            <td className="py-3 px-5">
                                <Link
                                    href={`/Customer/EditCustomer/${customer.customer_id}`}
                                    className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded-md transition"
                                >
                                    Edit
                                </Link>
                            </td>

                            <td className="py-3 px-5">
                                <button
                                    onClick={() => deleteCustomer(customer.customer_id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default CustomerTable;