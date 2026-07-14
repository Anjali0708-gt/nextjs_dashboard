"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ReportCards from "../components/dashboard_Component/StatCard.jsx";
import Filter from "./Report_compponent/Filter.jsx";
import ReportTable from "./Report_compponent/Reporttable.jsx";
import ReportBarChart from "../Report/Report_compponent/Bargraph.jsx"
export default function Report() {
  const [reports, setReports] = useState([]);
  const [reportcard, setReportcard] = useState({});
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReports();
    fetchReportstat();
  }, []);

  async function fetchReportstat() {
    const res = await axios.get("http://localhost:5000/api/dashboard");
    console.log("data",res.data)
    setReportcard(res.data.stats);
  }

  async function fetchReports(filters = {}) {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/report", {
        params: filters,
      });
      setReports(res.data?.reports || []);
    } finally {
      setLoading(false);
    }
  }
const chartData = [
  {
    name: "Customers",
    value: reportcard.totalUesr || 0,
  },
  {
    name: "Orders",
    value: reportcard.order || 0,
  },
  {
    name: "Pending",
    value: reportcard.pending || 0,
  },
  {
    name: "Completed",
    value: reportcard.complete || 0,
  },
  
];
  const cards = [
    { id: 1, title: "Total Customers", value: reportcard.totalUesr },
    { id: 2, title: "Total Orders", value: reportcard.order },
    { id: 3, title: "Pending Orders", value: reportcard.pending },
    { id: 4, title: "Completed Orders", value: reportcard.complete },
    { id: 5, title: "Revenue", value: reportcard.totalRevenu },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] text-slate-100">
      <main className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-10">
 
 
        <header className="relative mb-10 overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl">

  {/* Decorative Background */}
  <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl"></div>
  <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"></div>

  <div className="relative flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between">

    {/* Left Side */}
    <div>
      <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
        Dashboard
      </span>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
        Reports Overview
      </h1>

      
    </div>

    {/* Right Side */}
    <button
      onClick={() => setOpen(true)}
      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/40"
    >
      <span className="text-lg">🔍</span>
      Filter Reports
    </button>

  </div>

</header>

        {open && (
          <Filter
            onFilter={async (filters) => {
              await fetchReports(filters);
              setOpen(false);
            }}
            onClose={() => setOpen(false)}
          />
        )}
        {loading ? (
            <p className="py-8 text-center text-slate-300">Loading reports...</p>
          ) : reports.length > 0 ? (
            <ReportTable report={reports} />
          ) : (
            <p className="py-8 text-center text-slate-400">No reports found.</p>
          )}
        <ReportBarChart data={chartData} />
        
          

        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {cards.map((d) => (
            <ReportCards key={d.id} title={d.title} value={d.value} />
          ))}
        </div>

    
          
  
      </main>
    </div>
  );
}