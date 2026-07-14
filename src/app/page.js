import StatCard from "./components/dashboard_Component/StatCard";
import { Appointment } from "./components/dashboard_Component/Appointment";
import { QuickActicon } from "./components/dashboard_Component/QuickActicon";
import axios from "axios";

const data = async () => {
  const statsdata = await axios.get(`http://localhost:5000/api/dashboard`);
  console.log(statsdata)
  return statsdata.data.stats;
};

const appointmentData = async () => {
  const appointment = await axios.get("http://localhost:5000/api/order");
  return appointment.data.orders;
};

export default async function Home() {
  const dashboarddata = await data();
  const appointmentdata = await appointmentData();

  const cards = [
    { id: 1, title: "Total Customers", value: dashboarddata.totalUesr },
    { id: 2, title: "Total Orders", value: dashboarddata.order },
    { id: 3, title: "Pending Orders", value: dashboarddata.pending },
    { id: 6, title: "In Progress", value: dashboarddata.Progress },
    { id: 4, title: "Completed Orders", value: dashboarddata.complete },
    { id: 5, title: "Revenue", value: dashboarddata.totalRevenu },
  ];

  const appointmentCards = Array.isArray(appointmentdata)
    ? appointmentdata.map((item) => ({
        id: item._id,
        name: item.customerName,
        date: item.orderDate,
        deliveryDate: item.deliveryDate,
        purpose: item.dressType,
        amount: item.amount,
        status: item.status,
      }))
    : [];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] p-6 text-slate-100 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Dashboard
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
              Welcome back
            </h1>
          </div>

        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {cards.map((d) => (
            <StatCard key={d.id} title={d.title} value={d.value} />
          ))}
        </div>

        {/* Appointments */}
        <section className="overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/70 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/50 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">
              Today's Appointments
            </h2>
          
          </div>

          <div className="p-4 sm:p-6">
            {appointmentCards.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-14 text-slate-500">
                <p className="text-sm">No appointments scheduled today.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
                  <thead className="rounded-lg bg-slate-800/70 text-slate-100">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Name</th>
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 font-semibold">Amount</th>
                      <th className="px-4 py-3 font-semibold">
                        Delivery Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 bg-slate-900/50">
                    {appointmentCards.map((a) => (
                      <Appointment
                        key={a.id}
                        name={a.name}
                        date={a.date}
                        amount={a.amount}
                        time={a.deliveryDate}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Quick actions */}
        <QuickActicon />
      </div>
    </main>
  );
}