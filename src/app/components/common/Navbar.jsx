'use client';
import Link from "next/link";
import { FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 rounded-md">

  <h1 className="text-2xl font-bold ml-80">
    VK Stitch Studio
  </h1>

  <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
    <FaUserCircle className="text-2xl" />
  <Link
          href="/Cart"
          className="border-2 border-blue-500 bg-blue-100 text-black py-3 rounded-lg text-center hover:bg-blue-200 transition"
        >
          Add to cart
        </Link>
    
  </div>

</nav>

    
  );
}