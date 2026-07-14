import Link from "next/link";

export const QuickActicon = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5">
      <h2 className="text-2xl font-bold mb-5">Quick Actions</h2>

      <div className="grid grid-cols-4 gap-4">
        <Link
          href="/Customer/CreateCustomer"
          className="border-2 border-blue-500 bg-blue-100 text-black py-3 rounded-lg text-center hover:bg-blue-200 transition"
        >
          Add Customer
        </Link>

        <Link
          href="/Order/CreateOrder"
          className="border-2 border-blue-500 bg-blue-100 text-black py-3 rounded-lg text-center hover:bg-blue-200 transition"
        >
          Create Order
        </Link>

        <Link
          href="/Measurement/AddMeasurement"
          className="border-2 border-blue-500 bg-blue-100 text-black py-3 rounded-lg text-center hover:bg-blue-200 transition"
        >
          Add Measurements
        </Link>

        <Link
          href="/Order/CreateOrder"
          className="border-2 border-blue-500 bg-blue-100 text-black py-3 rounded-lg text-center hover:bg-blue-200 transition"
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
};