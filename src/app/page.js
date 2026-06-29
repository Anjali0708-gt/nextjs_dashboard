import StatCard from "./components/dashboard_Component/StatCard";
import { Appointment } from "./components/dashboard_Component/Appointment";
import { QuickActicon } from "./components/dashboard_Component/QuickActicon";

export default function Home() {
  const data = [
    {
      id: "1",
      title: "Total Customer",
      value: "170",
    },
    {
      id: "2",
      title: "Total Revenue",
      value: "7 Lakh",
    },
    {
      id: "3",
      title: "Pending Order",
      value: "17",
    },
    {
      id: "4",
      title: "Total Order",
      value: "170",
    },
  ];
  const appointments = [
  {
    id: 1,
    name: "Rahul Sharma",
    date: "2026-06-27",
    time: "10:00 AM",
    purpose: "Suit Measurement",
  },
  {
    id: 2,
    name: "Priya Verma",
    date: "2026-06-27",
    time: "11:30 AM",
    purpose: "Bridal Lehenga Trial",
  },
  {
    id: 3,
    name: "Amit Kumar",
    date: "2026-06-27",
    time: "01:00 PM",
    purpose: "Pant Alteration",
  },
  {
    id: 4,
    name: "Neha Singh",
    date: "2026-06-28",
    time: "09:30 AM",
    purpose: "Blouse Stitching",
  },
  {
    id: 5,
    name: "Vikram Patel",
    date: "2026-06-28",
    time: "02:00 PM",
    purpose: "Wedding Sherwani Fitting",
  },
  
];

  return (
  <main className="bg-gray-100 min-h-screen p-6">

    <h1 className="text-4xl font-bold text-gray-800 mb-8">
      Dashboard
    </h1>

    {/* Stat Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {data.map((d) => (
        <StatCard
          key={d.id}
          title={d.title}
          value={d.value}
        />
      ))}
    </div>

    {/* Appointments */}
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-5">
        Today's Appointments
      </h2>
      

      
        <table >
          <tbody>
        <tr>
        <th>Name</th>
        <th>Date</th>
        <th>Purpose</th>
        <th>Time</th>
        </tr>
        </tbody>
        </table>

        {appointments.map((a) => (
          <Appointment
            key={a.id}
            name={a.name}
            date={a.date}
            purpose={a.purpose}
            time={a.time}
          />
          
        ))}
      

    </div>
    <div>
      <QuickActicon/>
    </div>

  </main>
);
}