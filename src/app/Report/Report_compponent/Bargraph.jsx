"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function ReportBarChart({ data }) {
    console.log("Bar Chart Data:", data);

  return (
    <div className="mb-8 overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/75 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-6">
      <div className="mb-5 flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.K3em] text-blue-300">
            Analytics
          </p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            Business Performance
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          Visual overview of key business metrics
        </p>
      </div>

      <div className="h-[420px] rounded-2xl bg-slate-950/50 p-3 sm:p-4">
        <ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="value" fill="#2563eb" />
  </BarChart>
</ResponsiveContainer>
      </div>
    </div>
  );
}