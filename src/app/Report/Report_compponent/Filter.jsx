"use client";

import { useState } from "react";

export default function Filter({ onFilter, onClose }) {
  const [filter, setFilter] = useState({
    name: "",
    status: "",
    from: "",
    to: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onFilter?.(filter);
    onClose?.();
  }

  return (
    <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg shadow-black/20">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          value={filter.name}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-400"
        />

        <select
          name="status"
          value={filter.status}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none"
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="date"
          name="from"
          value={filter.from}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none"
        />
        <input
          type="date"
          name="to"
          value={filter.to}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none"
        />

        <div className="flex gap-3">
          <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500">
            Apply
          </button>

          <button type="button" onClick={onClose} className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-600">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}