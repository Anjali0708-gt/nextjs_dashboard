"use client";

export default function ReportTable({ report }) {

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700">
      <table className="min-w-full divide-y divide-slate-700 text-sm text-slate-200">
        <thead className="bg-slate-800/90 text-left text-slate-100">
          <tr>
            <th className="px-4 py-3 font-semibold">Sr No</th>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Phone</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Amount</th>
            <th className="px-4 py-3 font-semibold">Date</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-800 bg-slate-900/70">
          {report.map((item, index) => (
            <tr key={item._id} className="transition hover:bg-slate-800/70">
              <td className="px-4 py-3">{index + 1}</td>
              <td className="px-4 py-3">{item.customerName}</td>
              <td className="px-4 py-3">{item.phone}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium`}>
                  {item.status}
                </span>
              </td>
              <td className="px-4 py-3">₹ {item.amount}</td>
              <td className="px-4 py-3">{item.createdAt?.slice(0, 10) || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}