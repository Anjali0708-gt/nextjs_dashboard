'use client';

import { FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 rounded-md">

  <h1 className="text-2xl font-bold ml-80">
    VK Stitch Studio
  </h1>

  <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
    <FaUserCircle className="text-2xl" />
    <span>Logout</span>
  </div>

</nav>

    
  );
}