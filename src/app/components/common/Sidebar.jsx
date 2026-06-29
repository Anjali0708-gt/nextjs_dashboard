'use client';

import Link from 'next/link';
import {   FaTachometerAlt,
  FaUsers,
  FaRulerCombined,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaUserCircle,
 } from 'react-icons/fa';

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white flex flex-col sticky top-0">

      {/* Brand */}
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        VK Stitch Studio
      </div>

      {/* links */}
      <div className="flex flex-col gap-2 p-4 flex-1">

        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
          <FaTachometerAlt />
          Dashboard
        </Link>

        <Link
          href="/AddCustomer"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
            <FaUsers/>
          Customers
        </Link>

        <Link
          href="/measurements"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
            
            <FaRulerCombined/>
          Measurements
        </Link>

        <Link
          href="/Order"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
            <FaClipboardList/>   
          Orders
        </Link>

        <Link
          href="/reports"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
            <FaChartBar/>
          Reports
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
            <FaCog/>
          Settings
        </Link>

      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        <Link
          href="/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        
        >
            <FaUserCircle/>
          User Account
        </Link>
      </div>

    </div>
  );
}